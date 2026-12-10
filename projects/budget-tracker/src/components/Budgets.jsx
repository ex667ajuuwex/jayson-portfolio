import { money } from "../hooks";

export default function Budgets({ data }) {
  return (
    <ul className="budgets">
      {data.map((c) => {
        const pct = Math.min(100, (c.spent / c.budget) * 100);
        const over = c.spent > c.budget;
        return (
          <li key={c.id}>
            <div className="budget-row">
              <span className="budget-name">
                <span className="cat-icon" style={{ color: c.color, background: `${c.color}1a` }}>
                  <c.icon size={14} />
                </span>
                {c.label}
              </span>
              <span className={over ? "over" : "muted"}>
                {money(c.spent, { maximumFractionDigits: 0 })} / {money(c.budget, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="bar-track">
              <span className="bar-fill" style={{ width: `${pct}%`, background: over ? "var(--red)" : c.color }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
