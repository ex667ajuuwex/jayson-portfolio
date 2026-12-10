import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { FREE_SHIPPING_AT, PRODUCTS, PROMO_CODES, SHIPPING_FEE } from "./data";

const CartContext = createContext(null);
const KEY = "volt-cart-v1";

const initial = { items: {}, promo: null, wishlist: [] }; // items: { [productId]: qty }

function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const qty = (state.items[action.id] || 0) + (action.qty || 1);
      return { ...state, items: { ...state.items, [action.id]: Math.min(qty, 10) } };
    }
    case "set": {
      const items = { ...state.items };
      if (action.qty <= 0) delete items[action.id];
      else items[action.id] = Math.min(action.qty, 10);
      return { ...state, items };
    }
    case "promo":
      return { ...state, promo: action.code };
    case "wish":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id) ? state.wishlist.filter((x) => x !== action.id) : [...state.wishlist, action.id],
      };
    case "clear":
      return { ...state, items: {}, promo: null };
    default:
      return state;
  }
}

function load() {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return initial;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const value = useMemo(() => {
    const lines = Object.entries(state.items)
      .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
      .filter((l) => l.product);
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const subtotal = lines.reduce((a, l) => a + l.qty * l.product.price, 0);
    const discount = state.promo ? subtotal * PROMO_CODES[state.promo] : 0;
    const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    return { state, dispatch, lines, count, subtotal, discount, shipping, total: subtotal - discount + shipping };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
