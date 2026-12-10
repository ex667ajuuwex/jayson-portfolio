import { useState } from "react";
import { money } from "../hooks";

const W = 900;
const H = 240;
const PAD = { t: 16, r: 8, b: 28, l: 48 };

export default function TrendChart({ data }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(500, ...data.flatMap((d) => [d.income, d.expense]));
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const top = Math.ceil(max / step) * step;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * top);

  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const group = innerW / data.length;
  const barW = Math.min(22, group / 3.2);
  const y = (v) => PAD.t + innerH - (v / top) * innerH;

  return (
    <div className="trend">
      <div className="trend-legend">
        <span><i className="dot" style={{ background: "var(--green)" }} /> Income</span>
        <span><i className="dot" style={{ background: "var(--brand)" }} /> Expenses</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="trend-svg" role="img" aria-label="Income and expenses for the last 6 months">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} className="grid-line" />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" className="axis">
              {t >= 1000 ? `$${t / 1000}k` : `$${t}`}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = PAD.l + group * i + group / 2;
          return (
            <g key={d.key} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={PAD.l + group * i} y={PAD.t} width={group} height={innerH} fill={hover === i ? "var(--hover)" : "transparent"} rx="8" />
              <rect className="bar" x={cx - barW - 2} y={y(d.income)} width={barW} height={y(0) - y(d.income)} rx="5" fill="var(--green)" />
              <rect className="bar" x={cx + 2} y={y(d.expense)} width={barW} height={y(0) - y(d.expense)} rx="5" fill="var(--brand)" />
              <text x={cx} y={H - 8} textAnchor="middle" className="axis">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className="tooltip" style={{ left: `${((PAD.l + group * hover + group / 2) / W) * 100}%` }}>
          <strong>{data[hover].label}</strong>
          <span>In {money(data[hover].income, { maximumFractionDigits: 0 })}</span>
          <span>Out {money(data[hover].expense, { maximumFractionDigits: 0 })}</span>
        </div>
      )}
    </div>
  );
}
