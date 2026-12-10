import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag, SlidersHorizontal, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { CartProvider, useCart } from "./cart";
import { CATEGORIES, PRODUCTS, FREE_SHIPPING_AT } from "./data";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import Checkout from "./components/Checkout";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
};
const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

function Store() {
  const { count, dispatch } = useCart();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [onlyWish, setOnlyWish] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [toast, setToast] = useState("");
  const { state } = useCart();

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.price <= maxPrice &&
        (!onlyWish || state.wishlist.includes(p.id)) &&
        (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    ).sort(SORTS[sort].fn);
  }, [category, query, sort, maxPrice, onlyWish, state.wishlist]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (p, qty = 1) => {
    dispatch({ type: "add", id: p.id, qty });
    setToast(`${p.name} added to cart`);
  };

  const reset = () => {
    setCategory("All");
    setQuery("");
    setMaxPrice(MAX_PRICE);
    setOnlyWish(false);
  };

  return (
    <div className="page">
      <div className="promo-bar">
        <Truck size={14} /> Free shipping on orders over ${FREE_SHIPPING_AT} · Use code <b>SAVE10</b> for 10% off
      </div>

      <header className="header">
        <a href="#" className="logo">
          <span className="logo-mark">V</span>Volt
        </a>
        <label className="search">
          <Search size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search gadgets" aria-label="Search products" />
        </label>
        <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${count} items`}>
          <ShoppingBag size={20} />
          <span className="cart-label">Cart</span>
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">New season, new gear</p>
          <h1>Tech that keeps up with you.</h1>
          <p className="hero-sub">Headphones, laptops, wearables and more, with 2-year warranty and 30-day free returns.</p>
        </div>
        <ul className="perks">
          <li><Truck size={18} /> Fast delivery</li>
          <li><ShieldCheck size={18} /> 2-year warranty</li>
          <li><RotateCcw size={18} /> 30-day returns</li>
        </ul>
      </section>

      <div className="toolbar">
        <div className="chips" role="tablist" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={category === c} className={`chip ${category === c ? "is-on" : ""}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="filters">
          <label className="price-filter">
            <SlidersHorizontal size={16} />
            <span>Up to ${maxPrice}</span>
            <input type="range" min="30" max={MAX_PRICE} step="10" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} aria-label="Maximum price" />
          </label>
          <label className="check">
            <input type="checkbox" checked={onlyWish} onChange={(e) => setOnlyWish(e.target.checked)} /> Wishlist only
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="result-count">
        {products.length} {products.length === 1 ? "product" : "products"}
      </p>

      {products.length ? (
        <main className="grid">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onView={() => setViewing(p)} onAdd={() => addToCart(p)} />
          ))}
        </main>
      ) : (
        <div className="empty">
          <p>No products match your filters.</p>
          <button className="btn" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}

      <footer className="footer">
        Demo store, no real payments · Demo project by Jayson Rusia · React, Context + useReducer · <a href="/">Back to portfolio</a>
      </footer>

      {viewing && <ProductModal product={viewing} onClose={() => setViewing(null)} onAdd={(qty) => { addToCart(viewing, qty); setViewing(null); }} />}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckout(true); }} />
      {checkout && <Checkout onClose={() => setCheckout(false)} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}
