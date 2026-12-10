import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useCart } from "../cart";
import { money } from "../data";

const empty = { name: "", email: "", address: "", city: "", zip: "" };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email.";
  if (f.address.trim().length < 5) e.address = "Enter your street address.";
  if (f.city.trim().length < 2) e.city = "Enter your city.";
  if (!/^[A-Za-z0-9 -]{3,10}$/.test(f.zip.trim())) e.zip = "Enter a valid postal code.";
  return e;
}

export default function Checkout({ onClose }) {
  const { lines, total, count, dispatch } = useCart();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setOrder({ id: `VT-${Math.floor(100000 + Math.random() * 900000)}`, total, count, email: form.email });
    dispatch({ type: "clear" });
  };

  const field = (k, label, { wide, ...props } = {}) => (
    <label className={`field ${errors[k] ? "has-error" : ""} ${wide ? "wide" : ""}`}>
      <span>{label}</span>
      <input value={form[k]} onChange={set(k)} {...props} />
      {errors[k] && <small>{errors[k]}</small>}
    </label>
  );

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal checkout" role="dialog" aria-modal="true" aria-label="Checkout">
        <button className="close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        {order ? (
          <div className="done">
            <CheckCircle2 size={56} strokeWidth={1.5} />
            <h2>Order placed!</h2>
            <p className="muted">
              Order <b>{order.id}</b> · {order.count} {order.count === 1 ? "item" : "items"} · {money(order.total)}
            </p>
            <p className="muted small">A confirmation would be sent to {order.email}. This is a demo, so nothing was charged.</p>
            <button className="btn primary" onClick={onClose}>
              Continue shopping
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2>Checkout</h2>
            <p className="muted small">
              {lines.length} {lines.length === 1 ? "product" : "products"} · Total {money(total)}
            </p>
            <div className="form-grid">
              {field("name", "Full name", { autoComplete: "name", wide: true })}
              {field("email", "Email", { type: "email", autoComplete: "email", wide: true })}
              {field("address", "Street address", { autoComplete: "street-address", wide: true })}
              {field("city", "City", { autoComplete: "address-level2" })}
              {field("zip", "Postal code", { autoComplete: "postal-code" })}
            </div>
            <p className="demo-note">Payment is skipped in this demo.</p>
            <button className="btn primary block" type="submit">
              Place order · {money(total)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
