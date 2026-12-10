import { useEffect, useReducer } from "react";
import { seedTransactions } from "./data";

const KEY = "pocket-budget-v1";

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.item, ...state].sort((a, b) => b.date.localeCompare(a.date));
    case "remove":
      return state.filter((t) => t.id !== action.id);
    case "restore":
      return [action.item, ...state].sort((a, b) => b.date.localeCompare(a.date));
    case "reset":
      return seedTransactions();
    default:
      return state;
  }
}

function init() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    /* ignore */
  }
  return seedTransactions();
}

/** All transactions, saved to localStorage on every change. */
export function useTransactions() {
  const [items, dispatch] = useReducer(reducer, undefined, init);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);
  return [items, dispatch];
}

export const money = (n, opts = {}) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", ...opts }).format(n);
