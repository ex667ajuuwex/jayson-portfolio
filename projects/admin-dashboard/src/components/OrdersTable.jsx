import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { STATUSES, money } from "../data";
import StatusBadge from "./StatusBadge";

const PAGE_SIZE = 10;
const COLUMNS = [
  { key: "id", label: "Order" },
  { key: "customer", label: "Customer" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
  { key: "total", label: "Total", align: "right" },
];

function toCSV(rows) {
  const head = ["Order", "Customer", "Email", "Country", "Date", "Status", "Items", "Total"];
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = rows.map((o) =>
    [o.id, o.customer, o.email, o.country, new Date(o.date).toLocaleString("en-US"), o.status, o.items.map((i) => `${i.qty}x ${i.name}`).join("; "), o.total.toFixed(2)]
      .map(esc)
      .join(",")
  );
  return [head.join(","), ...lines].join("\n");
}

export default function OrdersTable({ orders, onOpen, onBulkStatus }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState({ key: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const [checked, setChecked] = useState([]);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = orders.filter(
      (o) =>
        (status === "All" || o.status === status) &&
        (!term || o.id.includes(term) || o.customer.toLowerCase().includes(term) || o.email.includes(term))
    );
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      const A = a[sort.key];
      const B = b[sort.key];
      return (typeof A === "number" ? A - B : String(A).localeCompare(String(B))) * dir;
    });
  }, [orders, q, status, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [q, status, sort]);
  useEffect(() => setChecked([]), [q, status, page]);

  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }));
  const allOnPage = visible.length > 0 && visible.every((o) => checked.includes(o.id));

  const exportCSV = () => {
    const blob = new Blob([toCSV(rows)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <div className="table-head">
        <h2>Orders</h2>
        <div className="table-tools">
          <label className="search">
            <Search size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order, name or email" aria-label="Search orders" />
          </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option>All</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button className="btn" onClick={exportCSV}>
            <Download size={16} /> <span>Export CSV</span>
          </button>
        </div>
      </div>

      {checked.length > 0 && (
        <div className="bulk">
          <span>{checked.length} selected</span>
          <button className="btn small" onClick={() => { onBulkStatus(checked, "Shipped"); setChecked([]); }}>
            Mark as shipped
          </button>
          <button className="btn small" onClick={() => { onBulkStatus(checked, "Delivered"); setChecked([]); }}>
            Mark as delivered
          </button>
          <button className="link" onClick={() => setChecked([])}>
            Clear
          </button>
        </div>
      )}

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th className="cb">
                <input
                  type="checkbox"
                  checked={allOnPage}
                  onChange={() => setChecked(allOnPage ? [] : visible.map((o) => o.id))}
                  aria-label="Select all on this page"
                />
              </th>
              {COLUMNS.map((c) => (
                <th key={c.key} className={c.align === "right" ? "r" : ""} aria-sort={sort.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                  <button onClick={() => toggleSort(c.key)}>
                    {c.label}
                    {sort.key === c.key && (sort.dir === "asc" ? <ArrowUp size={13} /> : <ArrowDown size={13} />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((o) => (
              <tr key={o.id} onClick={() => onOpen(o)} className={checked.includes(o.id) ? "is-checked" : ""}>
                <td className="cb" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={checked.includes(o.id)}
                    onChange={() => setChecked((c) => (c.includes(o.id) ? c.filter((x) => x !== o.id) : [...c, o.id]))}
                    aria-label={`Select order ${o.id}`}
                  />
                </td>
                <td className="mono">{o.id}</td>
                <td>
                  <span className="cust">{o.customer}</span>
                  <span className="muted tiny block">{o.country}</span>
                </td>
                <td className="nowrap">{new Date(o.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                <td>
                  <StatusBadge status={o.status} />
                </td>
                <td className="r strong">{money(o.total, 2)}</td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={6} className="no-rows">
                  No orders match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pager">
        <span className="muted small">
          {rows.length ? `${(page - 1) * PAGE_SIZE + 1}-${Math.min(page * PAGE_SIZE, rows.length)} of ${rows.length}` : "0 orders"}
        </span>
        <div className="pager-btns">
          <button className="icon-btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page">
            <ChevronLeft size={16} />
          </button>
          <span className="small">
            Page {page} of {pages}
          </span>
          <button className="icon-btn" disabled={page === pages} onClick={() => setPage((p) => p + 1)} aria-label="Next page">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
