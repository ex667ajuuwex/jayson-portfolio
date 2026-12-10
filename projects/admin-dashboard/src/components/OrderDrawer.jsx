import { useEffect } from "react";
import { CreditCard, Mail, MapPin, X } from "lucide-react";
import { STATUSES, money } from "../data";
import StatusBadge from "./StatusBadge";

export default function OrderDrawer({ order, onClose, onStatus }) {
  useEffect(() => {
    if (!order) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [order, onClose]);

  return (
    <>
      <div className={`drawer-scrim ${order ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${order ? "is-open" : ""}`} aria-hidden={!order} aria-label="Order details">
        {order && (
          <>
            <div className="drawer-head">
              <div>
                <p className="muted small">Order</p>
                <h2 className="mono">{order.id}</h2>
              </div>
              <button className="icon-btn" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="drawer-body">
              <div className="row-between">
                <StatusBadge status={order.status} />
                <span className="muted small">{new Date(order.date).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</span>
              </div>

              <h3>Customer</h3>
              <p className="strong">{order.customer}</p>
              <p className="muted small icon-line"><Mail size={14} /> {order.email}</p>
              <p className="muted small icon-line"><MapPin size={14} /> {order.country}</p>
              <p className="muted small icon-line"><CreditCard size={14} /> Paid with {order.payment}</p>

              <h3>Items</h3>
              <ul className="items">
                {order.items.map((it, i) => (
                  <li key={i}>
                    <span>
                      {it.qty} × {it.name}
                    </span>
                    <span>{money(it.price * it.qty, 2)}</span>
                  </li>
                ))}
                <li className="items-total">
                  <span>Total</span>
                  <span>{money(order.total, 2)}</span>
                </li>
              </ul>

              <h3>Update status</h3>
              <div className="status-picker">
                {STATUSES.map((s) => (
                  <button key={s} className={order.status === s ? "is-on" : ""} onClick={() => onStatus(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
