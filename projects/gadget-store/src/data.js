import { Headphones, Watch, Smartphone, Laptop, Keyboard, Mouse, Speaker, Camera, Gamepad2, Tablet, Usb, BatteryCharging } from "lucide-react";

export const CATEGORIES = ["All", "Audio", "Wearables", "Computers", "Accessories", "Gaming"];

export const PRODUCTS = [
  { id: "p1", name: "Pulse ANC Headphones", category: "Audio", price: 149, oldPrice: 199, rating: 4.7, reviews: 312, icon: Headphones, tint: ["#fde68a", "#f59e0b"], badge: "Sale", desc: "Over-ear headphones with active noise cancelling and 40 hours of battery life." },
  { id: "p2", name: "Orbit Smart Watch", category: "Wearables", price: 229, rating: 4.5, reviews: 198, icon: Watch, tint: ["#c7d2fe", "#6366f1"], badge: "New", desc: "Heart rate, sleep tracking, GPS and a bright always-on display." },
  { id: "p3", name: "Nova 5G Phone", category: "Computers", price: 699, rating: 4.6, reviews: 540, icon: Smartphone, tint: ["#bbf7d0", "#22c55e"], desc: "6.4-inch OLED screen, triple camera and all-day battery." },
  { id: "p4", name: "Aero 14 Laptop", category: "Computers", price: 1099, rating: 4.8, reviews: 221, icon: Laptop, tint: ["#bae6fd", "#0ea5e9"], badge: "Top rated", desc: "Thin and light 14-inch laptop with 16 GB RAM and a 1 TB SSD." },
  { id: "p5", name: "Clack Mechanical Keyboard", category: "Accessories", price: 89, rating: 4.4, reviews: 156, icon: Keyboard, tint: ["#fecaca", "#ef4444"], desc: "Hot-swappable switches, RGB backlight and a solid aluminium frame." },
  { id: "p6", name: "Glide Wireless Mouse", category: "Accessories", price: 49, rating: 4.3, reviews: 410, icon: Mouse, tint: ["#e9d5ff", "#a855f7"], desc: "Silent clicks, 70-day battery and works on any surface." },
  { id: "p7", name: "Boom Mini Speaker", category: "Audio", price: 59, oldPrice: 79, rating: 4.2, reviews: 289, icon: Speaker, tint: ["#fed7aa", "#f97316"], badge: "Sale", desc: "Waterproof Bluetooth speaker with surprisingly deep bass." },
  { id: "p8", name: "Snap 4K Action Camera", category: "Gaming", price: 249, rating: 4.5, reviews: 134, icon: Camera, tint: ["#a5f3fc", "#06b6d4"], desc: "4K60 video, image stabilisation and a waterproof case included." },
  { id: "p9", name: "Rally Pro Controller", category: "Gaming", price: 69, rating: 4.6, reviews: 377, icon: Gamepad2, tint: ["#fbcfe8", "#ec4899"], badge: "New", desc: "Wireless controller with back paddles and adjustable triggers." },
  { id: "p10", name: "Slate 11 Tablet", category: "Computers", price: 449, rating: 4.4, reviews: 188, icon: Tablet, tint: ["#d9f99d", "#84cc16"], desc: "11-inch display, stylus support and a magnetic keyboard cover." },
  { id: "p11", name: "Hub 7-in-1 USB-C", category: "Accessories", price: 39, rating: 4.1, reviews: 502, icon: Usb, tint: ["#e2e8f0", "#64748b"], desc: "HDMI, card reader, 3 USB ports and 100 W pass-through charging." },
  { id: "p12", name: "Charge 20K Power Bank", category: "Accessories", price: 45, rating: 4.5, reviews: 263, icon: BatteryCharging, tint: ["#fef08a", "#eab308"], desc: "20,000 mAh, fast charging and charges two devices at once." },
];

export const FREE_SHIPPING_AT = 100;
export const SHIPPING_FEE = 9.99;
export const PROMO_CODES = { SAVE10: 0.1, WELCOME5: 0.05 };

export const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
