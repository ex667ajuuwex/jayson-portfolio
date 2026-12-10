import { useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { ALL_CATEGORIES, categoryById } from "../data";
import { money } from "../hooks";

export default function TransactionList({ items, onRemove }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter(
      (t) =>
        (cat === "all" || t.category === cat) &&
        (!term || t.note.toLowerCase().includes(term) || categoryById[t.category].label.toLowerCase().includes(term))
    );
  }, [items, q, cat]);

  return (
    <>
      <div className="list-tools">
        <label className="search">
          <Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search transactions" />
        </label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No transactions match.</p>
      ) : (
        <ul className="tx-list">
          {filtered.map((t) => {
            const c = categoryById[t.category];
            return (
              <li key={t.id} className="tx">
                <span className="cat-icon lg" style={{ color: c.color, background: `${c.color}1a` }}>
                  <c.icon size={18} />
                </span>
                <div className="tx-main">
                  <p className="tx-note">{t.note || c.label}</p>
                  <p className="muted small">
                    {c.label} · {new Date(t.date + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                </div>
                <span className={`tx-amount ${t.type}`}>
                  {t.type === "income" ? "+" : "-"}
                  {money(t.amount)}
                </span>
                <button className="icon-btn ghost" onClick={() => onRemove(t)} aria-label={`Delete ${t.note}`}>
                  <Trash2 size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
