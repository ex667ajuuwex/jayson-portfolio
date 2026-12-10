import { ShoppingCart, Home, Car, Utensils, Film, HeartPulse, Zap, Wallet, Briefcase, Gift, MoreHorizontal } from "lucide-react";

export const EXPENSE_CATEGORIES = [
  { id: "groceries", label: "Groceries", color: "#10b981", icon: ShoppingCart, budget: 400 },
  { id: "rent", label: "Rent", color: "#6d28d9", icon: Home, budget: 1200 },
  { id: "transport", label: "Transport", color: "#f59e0b", icon: Car, budget: 150 },
  { id: "dining", label: "Dining out", color: "#ef4444", icon: Utensils, budget: 200 },
  { id: "fun", label: "Entertainment", color: "#ec4899", icon: Film, budget: 120 },
  { id: "health", label: "Health", color: "#06b6d4", icon: HeartPulse, budget: 100 },
  { id: "bills", label: "Bills", color: "#3b82f6", icon: Zap, budget: 220 },
  { id: "other", label: "Other", color: "#94a3b8", icon: MoreHorizontal, budget: 100 },
];

export const INCOME_CATEGORIES = [
  { id: "salary", label: "Salary", color: "#16a34a", icon: Briefcase },
  { id: "freelance", label: "Freelance", color: "#0d9488", icon: Wallet },
  { id: "gift", label: "Gifts", color: "#a855f7", icon: Gift },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
export const categoryById = Object.fromEntries(ALL_CATEGORIES.map((c) => [c.id, c]));

export const uid = () => Math.random().toString(36).slice(2, 10);

export const monthKey = (date) => date.slice(0, 7); // "2026-12-04" -> "2026-12"

export const todayISO = () => {
  const d = new Date();
  return iso(d.getFullYear(), d.getMonth(), d.getDate());
};

function iso(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** Demo data for the current month and the 5 before it, so the charts have something to show. */
export function seedTransactions() {
  const now = new Date();
  const list = [];
  let s = 7;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);

  for (let back = 5; back >= 0; back--) {
    const d = new Date(now.getFullYear(), now.getMonth() - back, 1);
    const y = d.getFullYear();
    const m = d.getMonth();
    const lastDay = back === 0 ? now.getDate() : new Date(y, m + 1, 0).getDate();
    const add = (day, type, category, amount, note) => {
      if (day <= lastDay) list.push({ id: uid(), type, category, amount: Math.round(amount * 100) / 100, date: iso(y, m, day), note });
    };

    add(1, "income", "salary", 3200, "Monthly salary");
    if (rand() > 0.4) add(14, "income", "freelance", 300 + Math.round(rand() * 500), "Website project");
    add(2, "expense", "rent", 1200, "Apartment rent");
    add(5, "expense", "bills", 85 + rand() * 40, "Electricity");
    add(6, "expense", "bills", 60, "Internet");
    add(20, "expense", "bills", 25, "Phone plan");
    for (let w = 0; w < 4; w++) add(3 + w * 7, "expense", "groceries", 60 + rand() * 50, "Supermarket");
    for (let i = 0; i < 5; i++) add(2 + Math.floor(rand() * 26), "expense", "transport", 10 + rand() * 25, "Fuel / rides");
    for (let i = 0; i < 4; i++) add(2 + Math.floor(rand() * 26), "expense", "dining", 15 + rand() * 45, "Dinner out");
    add(9, "expense", "fun", 15.99, "Streaming subscriptions");
    if (rand() > 0.5) add(18, "expense", "fun", 40 + rand() * 30, "Concert tickets");
    if (rand() > 0.6) add(11, "expense", "health", 30 + rand() * 60, "Pharmacy");
    add(24, "expense", "other", 20 + rand() * 40, "Household items");
  }
  return list.sort((a, b) => b.date.localeCompare(a.date));
}
