// ---------- Data ----------
const MENU = [
  { cat: "Coffee", name: "House Drip", desc: "Our daily single-origin, brewed fresh every hour.", price: 3.5 },
  { cat: "Coffee", name: "Sea Salt Latte", desc: "Espresso, steamed milk and a pinch of sea salt caramel.", price: 5.5, tag: "Best seller" },
  { cat: "Coffee", name: "Flat White", desc: "Double ristretto with silky microfoam.", price: 4.75 },
  { cat: "Coffee", name: "Cold Brew", desc: "Steeped for 18 hours. Smooth and chocolatey.", price: 4.5 },
  { cat: "Non-coffee", name: "Honey Lemon Cooler", desc: "Fresh lemon, wildflower honey and soda.", price: 4 },
  { cat: "Non-coffee", name: "Matcha Latte", desc: "Ceremonial-grade matcha with oat milk.", price: 5, tag: "New" },
  { cat: "Non-coffee", name: "Dark Hot Chocolate", desc: "70% cocoa, whole milk and a toasted marshmallow.", price: 4.5 },
  { cat: "Pastries", name: "Butter Croissant", desc: "Flaky, golden and baked every morning.", price: 3.75 },
  { cat: "Pastries", name: "Mango Cream Danish", desc: "Puff pastry with fresh mango custard.", price: 4.25, tag: "Best seller" },
  { cat: "Pastries", name: "Cinnamon Roll", desc: "Soft, sticky and topped with cream cheese icing.", price: 4 },
  { cat: "Meals", name: "Avocado Toast", desc: "Sourdough, smashed avocado, chili flakes and a poached egg.", price: 9.5 },
  { cat: "Meals", name: "Tuna Melt", desc: "Line-caught tuna, cheddar and toasted sourdough.", price: 10 },
];

// 0 = Sunday ... 6 = Saturday, hours in 24h
const HOURS = [
  { day: 1, label: "Monday", open: 7, close: 20 },
  { day: 2, label: "Tuesday", open: 7, close: 20 },
  { day: 3, label: "Wednesday", open: 7, close: 20 },
  { day: 4, label: "Thursday", open: 7, close: 20 },
  { day: 5, label: "Friday", open: 7, close: 22 },
  { day: 6, label: "Saturday", open: 7, close: 22 },
  { day: 0, label: "Sunday", open: 8, close: 18 },
];

const money = (n) => `$${n.toFixed(2)}`;
const fmtHour = (h) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;

// ---------- Nav ----------
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  links.classList.toggle("is-open", !open);
  document.body.classList.toggle("no-scroll", !open);
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }
});
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Menu with category tabs ----------
const tabs = document.querySelector(".tabs");
const grid = document.getElementById("menu-grid");
const categories = ["All", ...new Set(MENU.map((m) => m.cat))];

function renderMenu(cat) {
  const items = cat === "All" ? MENU : MENU.filter((m) => m.cat === cat);
  grid.innerHTML = items
    .map(
      (m, i) => `
      <article class="menu-item" style="animation-delay:${i * 40}ms">
        <div class="menu-top">
          <h3>${m.name}</h3>
          <span class="dots" aria-hidden="true"></span>
          <span class="price">${money(m.price)}</span>
        </div>
        <p>${m.desc}</p>
        ${m.tag ? `<span class="pill">${m.tag}</span>` : ""}
      </article>`
    )
    .join("");
  tabs.querySelectorAll("button").forEach((b) => {
    const active = b.dataset.cat === cat;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
}

tabs.innerHTML = categories
  .map((c) => `<button type="button" role="tab" data-cat="${c}">${c}</button>`)
  .join("");
tabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) renderMenu(btn.dataset.cat);
});
renderMenu("All");

// ---------- Opening hours + "open now" badge ----------
function localNow() {
  const d = new Date();
  return { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
}

const now = localNow();
document.getElementById("hours-body").innerHTML = HOURS.map(
  (h) => `<tr class="${h.day === now.day ? "is-today" : ""}">
      <th scope="row">${h.label}</th><td>${fmtHour(h.open)} to ${fmtHour(h.close)}</td>
    </tr>`
).join("");

const today = HOURS.find((h) => h.day === now.day);
const status = document.getElementById("open-status");
const isOpen = now.hour >= today.open && now.hour < today.close;
status.textContent = isOpen ? `Open now · until ${fmtHour(today.close)}` : `Closed now · opens ${fmtHour(today.open)}`;
status.classList.add(isOpen ? "is-open" : "is-closed");

// ---------- Reservation form ----------
const form = document.getElementById("reserve");
const dateInput = form.elements.date;
const timeSelect = form.elements.time;
const success = form.querySelector(".form-success");

const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const todayISO = toISO(new Date());
dateInput.min = todayISO;

function fillTimes() {
  const d = dateInput.value ? new Date(dateInput.value + "T00:00") : null;
  if (!d) {
    timeSelect.innerHTML = `<option value="">Pick a date first</option>`;
    return;
  }
  const h = HOURS.find((x) => x.day === d.getDay());
  const options = [];
  for (let t = h.open; t <= h.close - 1; t++) options.push(`<option value="${t}">${fmtHour(t)}</option>`);
  timeSelect.innerHTML = `<option value="">Choose a time</option>` + options.join("");
}
dateInput.addEventListener("change", fillTimes);
fillTimes();

function setError(input, msg) {
  const field = input.closest(".field");
  field.classList.toggle("has-error", Boolean(msg));
  field.querySelector(".error").textContent = msg || "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, date, time, phone, guests } = form.elements;
  const checks = [
    [name, name.value.trim().length >= 2 ? "" : "Please enter your name."],
    [date, date.value && date.value >= todayISO ? "" : "Choose today or a later date."],
    [time, time.value ? "" : "Choose a time."],
    [phone, /^\d{7,15}$/.test(phone.value.replace(/\D/g, "")) ? "" : "Enter a valid phone number."],
  ];
  checks.forEach(([input, msg]) => setError(input, msg));
  const firstBad = checks.find(([, msg]) => msg);
  if (firstBad) {
    firstBad[0].focus();
    return;
  }

  const when = new Date(date.value + "T00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  success.textContent = `Thanks, ${name.value.trim().split(" ")[0]}! Table for ${guests.value} on ${when} at ${fmtHour(Number(time.value))} is requested. We'll text you to confirm. (Demo: nothing was sent.)`;
  success.hidden = false;
  form.reset();
  fillTimes();
});
form.addEventListener("input", (e) => {
  if (e.target.closest(".has-error")) setError(e.target, "");
});

// ---------- Scroll reveal ----------
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");
if (reduce || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));
}
