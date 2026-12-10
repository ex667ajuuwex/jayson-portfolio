import { DollarSign, ShoppingBag, Receipt, RotateCcw, TrendingDown, TrendingUp } from "lucide-react";
import { money } from "../data";

function stats(list) {
  const paid = list.filter((o) => o.status !== "Refunded");
  const revenue = paid.reduce((a, o) => a + o.total, 0);
  return {
    revenue,
    orders: list.length,
    aov: paid.length ? revenue / paid.length : 0,
    refunds: list.length ? (list.filter((o) => o.status === "Refunded").length / list.length) * 100 : 0,
  };
}

function Sparkline({ values }) {
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${30 - (v / max) * 26}`).join(" ");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="spark" aria-hidden="true">
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function KpiCards({ current, previous, series, range }) {
  const now = stats(current);
  const before = stats(previous);
  const change = (a, b) => (b ? ((a - b) / b) * 100 : 0);

  const cards = [
    { label: "Revenue", value: money(now.revenue), delta: change(now.revenue, before.revenue), icon: DollarSign },
    { label: "Orders", value: now.orders.toLocaleString(), delta: change(now.orders, before.orders), icon: ShoppingBag },
    { label: "Avg. order value", value: money(now.aov, 2), delta: change(now.aov, before.aov), icon: Receipt },
    { label: "Refund rate", value: `${now.refunds.toFixed(1)}%`, delta: now.refunds - before.refunds, icon: RotateCcw, lowerIsBetter: true, points: true },
  ];

  return (
    <div className="kpis">
      {cards.map((c) => {
        const good = c.lowerIsBetter ? c.delta <= 0 : c.delta >= 0;
        const Trend = c.delta >= 0 ? TrendingUp : TrendingDown;
        return (
          <div key={c.label} className="panel kpi">
            <div className="kpi-top">
              <span className="kpi-icon">
                <c.icon size={18} />
              </span>
              <span className={`delta ${good ? "up" : "down"}`}>
                <Trend size={14} />
                {Math.abs(c.delta).toFixed(1)}
                {c.points ? " pts" : "%"}
              </span>
            </div>
            <p className="muted small">{c.label}</p>
            <p className="kpi-value">{c.value}</p>
            <div className={good ? "spark-up" : "spark-down"}>
              <Sparkline values={series.map((s) => s.value)} />
            </div>
            <p className="muted tiny">vs previous {range} days</p>
          </div>
        );
      })}
    </div>
  );
}
