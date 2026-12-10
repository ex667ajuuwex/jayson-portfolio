import { money } from "../data";

export default function TopProducts({ orders }) {
  const totals = {};
  orders
    .filter((o) => o.status !== "Refunded")
    .forEach((o) =>
      o.items.forEach((it) => {
        totals[it.name] ??= { revenue: 0, units: 0 };
        totals[it.name].revenue += it.price * it.qty;
        totals[it.name].units += it.qty;
      })
    );
  const rows = Object.entries(totals)
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
  const max = rows[0]?.revenue || 1;

  if (!rows.length) return <p className="muted">No sales in this period.</p>;

  return (
    <ul className="top-products">
      {rows.map((r, i) => (
        <li key={r.name}>
          <div className="tp-row">
            <span className="tp-rank">{i + 1}</span>
            <span className="tp-name">{r.name}</span>
            <span className="tp-rev">{money(r.revenue)}</span>
          </div>
          <div className="tp-bar">
            <span style={{ width: `${(r.revenue / max) * 100}%` }} />
          </div>
          <span className="muted tiny">{r.units} units sold</span>
        </li>
      ))}
    </ul>
  );
}
