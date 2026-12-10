import { ArrowDownRight, ArrowUpRight, PiggyBank, Wallet } from "lucide-react";
import { money } from "../hooks";

export default function SummaryCards({ income, expense, prevExpense }) {
  const balance = income - expense;
  const rate = income > 0 ? Math.round((balance / income) * 100) : 0;
  const change = prevExpense > 0 ? Math.round(((expense - prevExpense) / prevExpense) * 100) : null;

  const cards = [
    { label: "Income", value: money(income), icon: ArrowDownRight, tone: "green" },
    {
      label: "Expenses",
      value: money(expense),
      icon: ArrowUpRight,
      tone: "red",
      note: change === null ? "" : `${change > 0 ? "+" : ""}${change}% vs last month`,
    },
    { label: "Balance", value: money(balance), icon: Wallet, tone: balance >= 0 ? "violet" : "red" },
    { label: "Savings rate", value: `${rate}%`, icon: PiggyBank, tone: rate >= 20 ? "green" : "amber", note: rate >= 20 ? "On track" : "Aim for 20%" },
  ];

  return (
    <div className="summary span-2">
      {cards.map((c) => (
        <div key={c.label} className="card stat">
          <span className={`stat-icon ${c.tone}`}>
            <c.icon size={18} />
          </span>
          <p className="stat-label">{c.label}</p>
          <p className="stat-value">{c.value}</p>
          {c.note && <p className="stat-note">{c.note}</p>}
        </div>
      ))}
    </div>
  );
}
