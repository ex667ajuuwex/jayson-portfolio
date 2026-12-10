// Demo business data. Swap this file to reuse the app for any local business.

export const business = {
  name: "Sharp & Co. Barbers",
  tagline: "Book your next cut in under a minute",
  address: "128 Main Street, Springfield",
  phone: "(555) 010-2030",
  // 0 = Sunday ... 6 = Saturday
  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 9, // 9:00 AM
  closeHour: 18, // 6:00 PM
  slotMinutes: 30,
  daysAhead: 30,
};

export const services = [
  { id: "cut", name: "Classic Haircut", minutes: 30, price: 25, desc: "Cut, style and a clean neck shave." },
  { id: "cut-wash", name: "Haircut + Wash", minutes: 45, price: 35, desc: "Our classic cut with a relaxing shampoo." },
  { id: "beard", name: "Beard Trim", minutes: 20, price: 15, desc: "Shape-up, hot towel and beard oil." },
  { id: "kids", name: "Kids Cut", minutes: 30, price: 18, desc: "For ages 12 and below." },
  { id: "spa", name: "Hair Spa", minutes: 60, price: 55, desc: "Deep conditioning treatment and scalp massage." },
  { id: "color", name: "Hair Color", minutes: 90, price: 85, desc: "Full color with a consultation first." },
];

export const staff = [
  { id: "any", name: "No preference" },
  { id: "marcus", name: "Marcus" },
  { id: "sofia", name: "Sofia" },
  { id: "daniel", name: "Daniel" },
];
