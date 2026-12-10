import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, RotateCcw } from "lucide-react";
import { EXPENSE_CATEGORIES, monthKey, todayISO } from "./data";
import { useTransactions, money } from "./hooks";
import SummaryCards from "./components/SummaryCards";
import DonutChart from "./components/DonutChart";
import TrendChart from "./components/TrendChart";
import Budgets from "./components/Budgets";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";

const thisMonth = () => todayISO().slice(0, 7);
const shiftMonth = (key, n) => {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};
const monthLabel = (key, opts = { month: "long", year: "numeric" }) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", opts);
};

export default function App() {
  const [items, dispatch] = useTransactions();
  const [month, setMonth] = useState(thisMonth);
  const [formOpen, setFormOpen] = useState(false);
  const [undo, setUndo] = useState(null);

  const monthItems = useMemo(() => items.filter((t) => monthKey(t.date) === month), [items, month]);

  const totals = useMemo(() => {
    const sum = (list, type) => list.filter((t) => t.type === type).reduce((a, t) => a + t.amount, 0);
    const prevItems = items.filter((t) => monthKey(t.date) === shiftMonth(month, -1));
    return {
      income: sum(monthItems, "income"),
      expense: sum(monthItems, "expense"),
      prevExpense: sum(prevItems, "expense"),
    };
  }, [items, monthItems, month]);

  const byCategory = useMemo(
    () =>
      EXPENSE_CATEGORIES.map((c) => ({
        ...c,
        spent: monthItems.filter((t) => t.type === "expense" && t.category === c.id).reduce((a, t) => a + t.amount, 0),
      })),
    [monthItems]
  );

  const trend = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const key = shiftMonth(month, i - 5);
        const list = items.filter((t) => monthKey(t.date) === key);
        return {
          key,
          label: monthLabel(key, { month: "short" }),
          income: list.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0),
          expense: list.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0),
        };
      }),
    [items, month]
  );

  const remove = (item) => {
    dispatch({ type: "remove", id: item.id });
    setUndo(item);
  };

  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), 5000);
    return () => clearTimeout(t);
  }, [undo]);

  const isCurrent = month === thisMonth();

  return (
    <div className="app">
      <header className="top">
        <div className="logo">
          <span className="logo-mark">$</span>
          <span>Pocket Budget</span>
        </div>
        <div className="month-picker" aria-label="Choose month">
          <button className="icon-btn" onClick={() => setMonth((m) => shiftMonth(m, -1))} aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>
          <span className="month-label">{monthLabel(month)}</span>
          <button className="icon-btn" onClick={() => setMonth((m) => shiftMonth(m, 1))} disabled={isCurrent} aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>
        <button className="btn primary" onClick={() => setFormOpen(true)}>
          <Plus size={18} /> <span>Add transaction</span>
        </button>
      </header>

      <main className="grid">
        <SummaryCards {...totals} />

        <section className="card span-2">
          <div className="card-head">
            <h2>Income vs. expenses</h2>
            <span className="muted">Last 6 months</span>
          </div>
          <TrendChart data={trend} />
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Spending by category</h2>
          </div>
          <DonutChart data={byCategory.filter((c) => c.spent > 0)} total={totals.expense} />
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Monthly budgets</h2>
          </div>
          <Budgets data={byCategory} />
        </section>

        <section className="card span-2">
          <div className="card-head">
            <h2>Transactions</h2>
            <span className="muted">{monthItems.length} this month</span>
          </div>
          <TransactionList items={monthItems} onRemove={remove} />
        </section>
      </main>

      <footer className="footer">
        <button className="link" onClick={() => window.confirm("Reset all data to the demo data?") && dispatch({ type: "reset" })}>
          <RotateCcw size={14} /> Reset demo data
        </button>
        <span>
          Demo project by Jayson Rusia · React, useReducer, SVG charts, localStorage · <a href="/">Back to portfolio</a>
        </span>
      </footer>

      {formOpen && (
        <TransactionForm
          defaultDate={isCurrent ? todayISO() : `${month}-01`}
          onClose={() => setFormOpen(false)}
          onSave={(item) => {
            dispatch({ type: "add", item });
            setMonth(monthKey(item.date));
            setFormOpen(false);
          }}
        />
      )}

      {undo && (
        <div className="toast" role="status">
          Deleted "{undo.note || "transaction"}" ({money(undo.amount)})
          <button
            onClick={() => {
              dispatch({ type: "restore", item: undo });
              setUndo(null);
            }}
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
