import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../cart";
import { FREE_SHIPPING_AT, PROMO_CODES, money } from "../data";
import ProductArt from "./ProductArt";

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { lines, subtotal, discount, shipping, total, state, dispatch } = useCart();
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const applyCode = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (PROMO_CODES[c]) {
      dispatch({ type: "promo", code: c });
      setCodeMsg(`${c} applied: ${PROMO_CODES[c] * 100}% off`);
      setCode("");
    } else {
      setCodeMsg("That code isn't valid. Try SAVE10.");
    }
  };

  const toFree = Math.max(0, FREE_SHIPPING_AT - (subtotal - discount));

  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open} aria-label="Shopping cart">
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button className="close static" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={40} strokeWidth={1.4} />
            <p>Your cart is empty.</p>
            <button className="btn" onClick={onClose}>
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            {toFree > 0 ? (
              <div className="ship-meter">
                <p>
                  Add <b>{money(toFree)}</b> more for free shipping
                </p>
                <span style={{ width: `${Math.min(100, ((subtotal - discount) / FREE_SHIPPING_AT) * 100)}%` }} />
              </div>
            ) : (
              <div className="ship-meter done">
                <p>You've unlocked free shipping 🎉</p>
              </div>
            )}

            <ul className="lines">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <div className="line-art">
                    <ProductArt product={p} size={28} />
                  </div>
                  <div className="line-main">
                    <p className="line-name">{p.name}</p>
                    <p className="muted small">{money(p.price)}</p>
                    <div className="qty sm">
                      <button onClick={() => dispatch({ type: "set", id: p.id, qty: qty - 1 })} aria-label="Decrease"><Minus size={14} /></button>
                      <span>{qty}</span>
                      <button onClick={() => dispatch({ type: "set", id: p.id, qty: qty + 1 })} aria-label="Increase"><Plus size={14} /></button>
                    </div>
                  </div>
                  <div className="line-end">
                    <b>{money(p.price * qty)}</b>
                    <button className="remove" onClick={() => dispatch({ type: "set", id: p.id, qty: 0 })} aria-label={`Remove ${p.name}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <form className="promo" onSubmit={applyCode}>
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
                <button className="btn">Apply</button>
              </form>
              {codeMsg && <p className={`small ${state.promo ? "ok" : "bad"}`}>{codeMsg}</p>}
              <dl className="totals">
                <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                {discount > 0 && <div><dt>Discount ({state.promo})</dt><dd>-{money(discount)}</dd></div>}
                <div><dt>Shipping</dt><dd>{shipping ? money(shipping) : "Free"}</dd></div>
                <div className="grand"><dt>Total</dt><dd>{money(total)}</dd></div>
              </dl>
              <button className="btn primary block" onClick={onCheckout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
