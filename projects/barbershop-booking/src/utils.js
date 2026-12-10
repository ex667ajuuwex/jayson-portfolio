import { business } from "./data";

export const money = (n) => `$${n.toLocaleString("en-US")}`;

export const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const fromKey = (key) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const formatDate = (key, opts = { weekday: "long", month: "long", day: "numeric" }) =>
  fromKey(key).toLocaleDateString("en-US", opts);

export const formatTime = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const isOpenDay = (d) => business.openDays.includes(d.getDay());

export const isBookableDay = (d, today = startOfDay(new Date())) => {
  const last = new Date(today);
  last.setDate(last.getDate() + business.daysAhead);
  return isOpenDay(d) && d >= today && d <= last;
};

// Small deterministic hash so "already booked" demo slots stay the same on every visit.
const hash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/** Every slot of the day, with a reason when it can't be booked. */
export function getSlots(dateKey, service, myBookings = [], now = new Date()) {
  const { openHour, closeHour, slotMinutes } = business;
  const open = openHour * 60;
  const close = closeHour * 60;
  const isToday = dateKey === toKey(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  // demo "busy" times from other customers
  const taken = new Set();
  for (let t = open; t < close; t += slotMinutes) {
    if (hash(`${dateKey}-${t}`) % 100 < 28) taken.add(t);
  }
  // the visitor's own bookings block their time too
  myBookings
    .filter((b) => b.date === dateKey && b.status === "confirmed")
    .forEach((b) => {
      for (let t = b.start; t < b.start + b.minutes; t += slotMinutes) taken.add(t - (t % slotMinutes));
    });

  const slots = [];
  for (let t = open; t + service.minutes <= close; t += slotMinutes) {
    let reason = null;
    if (isToday && t <= nowMinutes + 30) reason = "past";
    else {
      for (let x = t; x < t + service.minutes; x += slotMinutes) {
        if (taken.has(x)) {
          reason = "booked";
          break;
        }
      }
    }
    slots.push({ start: t, label: formatTime(t), available: !reason, reason });
  }
  return slots;
}

export const makeRef = () => `BK-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

export const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  const digits = form.phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number.";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "That email doesn't look right.";
  return errors;
};
