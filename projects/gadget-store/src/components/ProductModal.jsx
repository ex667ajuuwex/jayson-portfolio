import { useEffect, useState } from "react";
import { Minus, Plus, X, Check } from "lucide-react";
import { money } from "../data";
import ProductArt from "./ProductArt";
import Stars from "./Stars";

export default function ProductModal({ product: p, onClose, onAdd }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal product-modal" role="dialog" aria-modal="true" aria-label={p.name}>
        <button className="close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <ProductArt product={p} size={140} />
        <div className="modal-body">
          <p className="muted small">{p.category}</p>
          <h2>{p.name}</h2>
          <Stars rating={p.rating} reviews={p.reviews} />
          <p className="price lg">
            {money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}
          </p>
          <p className="desc">{p.desc}</p>
          <ul className="ticks">
            <li><Check size={16} /> In stock, ships in 1 to 2 days</li>
            <li><Check size={16} /> 2-year warranty</li>
            <li><Check size={16} /> Free returns within 30 days</li>
          </ul>
          <div className="buy-row">
            <div className="qty" aria-label="Quantity">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease"><Minus size={16} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase"><Plus size={16} /></button>
            </div>
            <button className="btn primary grow" onClick={() => onAdd(qty)}>
              Add to cart · {money(p.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
