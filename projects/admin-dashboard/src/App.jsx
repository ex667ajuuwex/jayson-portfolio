import { useMemo, useState } from "react";
import { Bell, LayoutDashboard, Menu, Package, ShoppingCart, X } from "lucide-react";
import { generateOrders, dayKey } from "./data";
import KpiCards from "./components/KpiCards";
import RevenueChart from "./components/RevenueChart";
import TopProducts from "./components/TopProducts";
import OrdersTable from "./components/OrdersTable";
import OrderDrawer from "./components/OrderDrawer";

const RANGES = [7, 30, 90];

const NAV = [
  { href: "#overview", label: "Overview", icon: LayoutDashboard },
  { href: "#orders", label: "Orders", icon: ShoppingCart },
  { href: "#products", label: "Top products", icon: Package },
];

function inRange(orders, from, to) {
  return orders.filter((o) => {
    const t = new Date(o.date).getTime();
    return t > from && t <= to;
  });
}

export default function App() {
  const [orders, setOrders] = useState(generateOrders);
  const [range, setRange] = useState(30);
  const [navOpen, setNavOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const { current, previous, series } = useMemo(() => {
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    const span = range * 86400000;
    const current = inRange(orders, end - span, +end);
    const previous = inRange(orders, end - 2 * span, end - span);

    // revenue per day for the chart
    const byDay = {};
    current.forEach((o) => {
      if (o.status === "Refunded") return;
      byDay[dayKey(o.date)] = (byDay[dayKey(o.date)] || 0) + o.total;
    });
    const series = Array.from({ length: range }, (_, i) => {
      const d = new Date(end);
      d.setDate(d.getDate() - (range - 1 - i));
      const key = d.toISOString().slice(0, 10);
      return { key, date: d, value: byDay[key] || 0 };
    });
    return { current, previous, series };
  }, [orders, range]);

  const updateStatus = (ids, status) => {
    setOrders((list) => list.map((o) => (ids.includes(o.id) ? { ...o, status } : o)));
    setSelected((s) => (s && ids.includes(s.id) ? { ...s, status } : s));
  };

  return (
    <div className="shell">
      <aside className={`sidebar ${navOpen ? "is-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">N</span>
          Northwind
          <button className="icon-btn only-mobile" onClick={() => setNavOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <nav>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setNavOpen(false)}>
              <n.icon size={18} />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="side-card">
          <p className="side-title">Demo admin</p>
          <p>Data is generated in the browser. Changes reset on refresh.</p>
          <a href="/">Back to portfolio</a>
        </div>
      </aside>
      {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn only-mobile" onClick={() => setNavOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <div>
            <h1>Sales overview</h1>
            <p className="muted small">Northwind Office Supply · all amounts in USD</p>
          </div>
          <div className="top-right">
            <div className="segmented" role="group" aria-label="Date range">
              {RANGES.map((r) => (
                <button key={r} className={range === r ? "is-on" : ""} onClick={() => setRange(r)} aria-pressed={range === r}>
                  {r}d
                </button>
              ))}
            </div>
            <button className="icon-btn bell" aria-label="Notifications">
              <Bell size={18} />
              <span className="ping" />
            </button>
            <span className="avatar" title="Signed in as Jayson">JR</span>
          </div>
        </header>

        <section id="overview">
          <KpiCards current={current} previous={previous} series={series} range={range} />
        </section>

        <div className="two-col">
          <section className="panel">
            <div className="panel-head">
              <h2>Revenue</h2>
              <span className="muted small">Last {range} days</span>
            </div>
            <RevenueChart series={series} />
          </section>
          <section className="panel" id="products">
            <div className="panel-head">
              <h2>Top products</h2>
              <span className="muted small">By revenue</span>
            </div>
            <TopProducts orders={current} />
          </section>
        </div>

        <section className="panel" id="orders">
          <OrdersTable orders={orders} onOpen={setSelected} onBulkStatus={updateStatus} />
        </section>

        <p className="footer">Demo project by Jayson Rusia · React, useMemo, SVG charts, sortable data table</p>
      </div>

      <OrderDrawer order={selected} onClose={() => setSelected(null)} onStatus={(s) => updateStatus([selected.id], s)} />
    </div>
  );
}
