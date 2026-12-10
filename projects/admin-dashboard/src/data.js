// Generates a realistic, repeatable set of orders (same data on every visit).

const FIRST = ["Olivia", "Liam", "Emma", "Noah", "Ava", "Ethan", "Mia", "Lucas", "Sophia", "Mason", "Isabella", "Logan", "Chloe", "James", "Grace", "Henry", "Zoe", "Jack", "Lily", "Leo"];
const LAST = ["Smith", "Johnson", "Brown", "Garcia", "Miller", "Davis", "Wilson", "Taylor", "Clark", "Lewis", "Walker", "Young", "King", "Wright", "Scott", "Green"];
const COUNTRIES = ["United States", "Australia", "United Kingdom", "Canada", "Philippines", "Germany", "Singapore"];

export const PRODUCTS = [
  { name: "Ergo Desk Chair", price: 289 },
  { name: "Standing Desk", price: 549 },
  { name: "Monitor Arm", price: 89 },
  { name: "Desk Lamp", price: 59 },
  { name: "Wireless Keyboard", price: 79 },
  { name: "Laptop Stand", price: 45 },
  { name: "Noise-Cancel Headset", price: 199 },
  { name: "Webcam 4K", price: 129 },
];

export const STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Refunded"];

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateOrders(count = 260) {
  const rand = rng(42);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const orders = [];

  for (let i = 0; i < count; i++) {
    // more recent days get slightly more orders, so the chart trends up
    const daysAgo = Math.floor(Math.pow(rand(), 1.25) * 90);
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(8 + Math.floor(rand() * 13), Math.floor(rand() * 60));

    const items = [];
    const lines = rand() > 0.7 ? 2 : 1;
    for (let l = 0; l < lines; l++) {
      const p = pick(PRODUCTS);
      items.push({ ...p, qty: rand() > 0.8 ? 2 : 1 });
    }
    const total = items.reduce((a, it) => a + it.price * it.qty, 0);

    let status;
    if (daysAgo <= 1) status = pick(["Pending", "Processing", "Processing"]);
    else if (daysAgo <= 4) status = pick(["Processing", "Shipped", "Shipped"]);
    else status = rand() > 0.94 ? "Refunded" : "Delivered";

    const first = pick(FIRST);
    const last = pick(LAST);
    orders.push({
      id: `#${10400 + count - i}`,
      customer: `${first} ${last}`,
      email: `${first}.${last}${Math.floor(rand() * 90 + 10)}@example.com`.toLowerCase(),
      country: pick(COUNTRIES),
      date: date.toISOString(),
      items,
      total,
      status,
      payment: pick(["Visa", "Mastercard", "PayPal", "Apple Pay"]),
    });
  }
  return orders.sort((a, b) => b.date.localeCompare(a.date)).map((o, i, arr) => ({ ...o, id: `#${10400 + arr.length - i}` }));
}

export const money = (n, digits = 0) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

export const dayKey = (iso) => iso.slice(0, 10);
