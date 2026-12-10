import { useRef, useState } from "react";
import { money } from "../data";

const W = 720;
const H = 330;
const P = { t: 14, r: 12, b: 26, l: 50 };

export default function RevenueChart({ series }) {
  const [hover, setHover] = useState(null);
  const svg = useRef(null);

  const max = Math.max(...series.map((s) => s.value), 100);
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const top = Math.ceil(max / step) * step;
  const iw = W - P.l - P.r;
  const ih = H - P.t - P.b;
  const x = (i) => P.l + (series.length === 1 ? iw / 2 : (i / (series.length - 1)) * iw);
  const y = (v) => P.t + ih - (v / top) * ih;

  // smooth-ish line through the points
  const line = series.map((s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(series.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const labelEvery = Math.ceil(series.length / 6);

  const onMove = (e) => {
    const r = svg.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(((px - P.l) / iw) * (series.length - 1));
    setHover(Math.max(0, Math.min(series.length - 1, i)));
  };

  const h = hover !== null ? series[hover] : null;

  return (
    <div className="chart">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="chart-svg"
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label="Daily revenue"
      >
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={P.l} x2={W - P.r} y1={y(top * f)} y2={y(top * f)} className="grid" />
            <text x={P.l - 8} y={y(top * f) + 4} textAnchor="end" className="axis">
              {top * f >= 1000 ? `$${(top * f) / 1000}k` : `$${top * f}`}
            </text>
          </g>
        ))}
        {series.map((s, i) =>
          i % labelEvery === 0 || i === series.length - 1 ? (
            <text key={s.key} x={x(i)} y={H - 6} textAnchor="middle" className="axis">
              {s.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </text>
          ) : null
        )}
        <path d={area} fill="url(#fill)" className="area" />
        <path d={line} fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinejoin="round" className="line" />
        {h && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={y(0)} className="crosshair" />
            <circle cx={x(hover)} cy={y(h.value)} r="5" fill="#fff" stroke="var(--brand)" strokeWidth="2.5" />
          </g>
        )}
      </svg>
      {h && (
        <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <span className="muted tiny">{h.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
          <strong>{money(h.value)}</strong>
        </div>
      )}
    </div>
  );
}
