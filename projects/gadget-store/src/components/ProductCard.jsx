import { Heart, Plus } from "lucide-react";
import { useCart } from "../cart";
import { money } from "../data";
import ProductArt from "./ProductArt";
import Stars from "./Stars";

export default function ProductCard({ product: p, index, onView, onAdd }) {
  const { state, dispatch } = useCart();
  const wished = state.wishlist.includes(p.id);

  return (
    <article className="card" style={{ animationDelay: `${index * 40}ms` }}>
      <button className="card-art" onClick={onView} aria-label={`View ${p.name}`}>
        <ProductArt product={p} />
        {p.badge && <span className={`badge ${p.badge === "Sale" ? "sale" : ""}`}>{p.badge}</span>}
      </button>
      <button
        className={`wish ${wished ? "is-on" : ""}`}
        onClick={() => dispatch({ type: "wish", id: p.id })}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={wished}
      >
        <Heart size={18} />
      </button>
      <div className="card-body">
        <p className="muted small">{p.category}</p>
        <h3>
          <button className="link-title" onClick={onView}>
            {p.name}
          </button>
        </h3>
        <Stars rating={p.rating} reviews={p.reviews} />
        <div className="card-foot">
          <p className="price">
            {money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}
          </p>
          <button className="add" onClick={onAdd} aria-label={`Add ${p.name} to cart`}>
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
