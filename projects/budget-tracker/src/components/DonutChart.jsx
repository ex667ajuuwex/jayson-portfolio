import { useState } from "react";
import { money } from "../hooks";

const R = 70;
const C = 2 * Math.PI * R;

export default function DonutChart({ data, total }) {
  const [active, setActive] = useState(null);

  if (!data.length) return <p className="empty">No expenses this month yet.</p>;

  const sorted = [...data].sort((a, b) => b.spent - a.spent);
  let offset = 0;
  const focus = active ? sorted.find((d) => d.id === active) : null;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 200 200" className="donut" role="img" aria-label="Spending by category">
        <circle cx="100" cy="100" r={R} fill="none" stroke="var(--line)" strokeWidth="26" />
        {sorted.map((d) => {
          const len = (d.spent / total) * C;
          const seg = (
            <circle
              key={d.id}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={d.color}
              strokeWidth={active === d.id ? 32 : 26}
              strokeDasharray={`${Math.max(len - 2, 0)} ${C}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 100 100)"
              className="donut-seg"
              style={{ opacity: active && active !== d.id ? 0.35 : 1 }}
              onMouseEnter={() => setActive(d.id)}
              onMouseLeave={() => setActive(null)}
            />
          );
          offset += len;
          return seg;
        })}
        <text x="100" y="94" textAnchor="middle" className="donut-label">
          {focus ? focus.label : "Total spent"}
        </text>
        <text x="100" y="118" textAnchor="middle" className="donut-value">
          {money(focus ? focus.spent : total, { maximumFractionDigits: 0 })}
        </text>
      </svg>

      <ul className="legend">
        {sorted.map((d) => (
          <li
            key={d.id}
            onMouseEnter={() => setActive(d.id)}
            onMouseLeave={() => setActive(null)}
            className={active === d.id ? "is-active" : ""}
          >
            <span className="dot" style={{ background: d.color }} />
            <span className="legend-name">{d.label}</span>
            <span className="legend-pct">{Math.round((d.spent / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
