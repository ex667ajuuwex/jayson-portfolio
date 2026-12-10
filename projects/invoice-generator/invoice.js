const STORAGE_KEY = "invoice-generator-v2";

const $ = (sel) => document.querySelector(sel);
const form = $("#editor");
const itemsEl = $("#items");
const preview = $("#preview");
const savedMsg = $("#saved-msg");
const rowTpl = $("#item-row");

// ---------- helpers ----------
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const nl2br = (s) => esc(s).replace(/\n/g, "<br>");
const longDate = (v) => (v ? new Date(v + "T00:00").toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" }) : "");

let money = () => "";
const setCurrency = (code) => {
  const fmt = new Intl.NumberFormat(code === "PHP" ? "en-PH" : "en-US", { style: "currency", currency: code });
  money = (n) => fmt.format(n);
};

// ---------- state ----------
function blankInvoice(number = nextNumber()) {
  const today = new Date();
  return {
    number,
    issued: iso(today),
    due: iso(addDays(today, 15)),
    currency: "PHP",
    fromName: "",
    fromEmail: "",
    fromAddress: "",
    toName: "",
    toEmail: "",
    toAddress: "",
    items: [{ desc: "", qty: 1, rate: 0 }],
    tax: 0,
    discount: 0,
    notes: "",
  };
}

function sampleInvoice() {
  return {
    ...blankInvoice(state?.number),
    currency: "USD",
    fromName: "Jayson Rusia",
    fromEmail: "hello@example.com",
    fromAddress: "Botolan, Zambales\nPhilippines",
    toName: "Driftwood Coffee Co.",
    toEmail: "owner@driftwood.example",
    toAddress: "12 Harbor Street\nSan Diego, CA",
    items: [
      { desc: "Responsive landing page (HTML, CSS, JS)", qty: 1, rate: 650 },
      { desc: "Online reservation form", qty: 1, rate: 150 },
      { desc: "Social media graphics in Canva", qty: 6, rate: 15 },
      { desc: "Hosting setup and deployment", qty: 1, rate: 90 },
    ],
    tax: 8,
    discount: 5,
    notes: "Payment due within 15 days.\nBank transfer or PayPal: details sent by email (demo)\nThank you for your business!",
  };
}

function nextNumber() {
  const year = new Date().getFullYear();
  let count = 0;
  try {
    count = Number(localStorage.getItem(`${STORAGE_KEY}-count`)) || 0;
  } catch {}
  return `INV-${year}-${String(count + 1).padStart(3, "0")}`;
}

let state;
try {
  state = JSON.parse(localStorage.getItem(STORAGE_KEY));
} catch {}
if (!state || !Array.isArray(state.items)) state = sampleInvoice();

// ---------- totals ----------
function totals(s) {
  const subtotal = s.items.reduce((sum, it) => sum + num(it.qty) * num(it.rate), 0);
  const discount = subtotal * (num(s.discount) / 100);
  const taxable = subtotal - discount;
  const tax = taxable * (num(s.tax) / 100);
  return { subtotal, discount, tax, total: taxable + tax };
}

// ---------- render ----------
function fillForm() {
  for (const el of form.elements) {
    if (el.name && el.name in state) el.value = state[el.name];
  }
  renderItems();
}

function renderItems() {
  itemsEl.innerHTML = "";
  state.items.forEach((it, i) => {
    const row = rowTpl.content.firstElementChild.cloneNode(true);
    row.dataset.index = i;
    row.querySelector('[data-field="desc"]').value = it.desc;
    row.querySelector('[data-field="qty"]').value = it.qty;
    row.querySelector('[data-field="rate"]').value = it.rate;
    row.querySelector(".remove").disabled = state.items.length === 1;
    itemsEl.append(row);
  });
  updateAmounts();
}

function updateAmounts() {
  itemsEl.querySelectorAll(".item").forEach((row) => {
    const it = state.items[row.dataset.index];
    row.querySelector("output").textContent = money(num(it.qty) * num(it.rate));
  });
}

function renderPreview() {
  const t = totals(state);
  const rows = state.items
    .filter((it) => it.desc || num(it.rate))
    .map(
      (it) => `<tr>
        <td>${esc(it.desc) || "<em>Untitled item</em>"}</td>
        <td class="r">${num(it.qty)}</td>
        <td class="r">${money(num(it.rate))}</td>
        <td class="r">${money(num(it.qty) * num(it.rate))}</td>
      </tr>`
    )
    .join("");

  preview.innerHTML = `
    <header class="p-head">
      <div>
        <p class="p-from">${esc(state.fromName) || "Your name"}</p>
        <p class="p-small">${nl2br(state.fromAddress)}${state.fromEmail ? "<br>" + esc(state.fromEmail) : ""}</p>
      </div>
      <div class="r">
        <p class="p-title">Invoice</p>
        <p class="p-small"># ${esc(state.number)}</p>
      </div>
    </header>

    <section class="p-meta">
      <div>
        <p class="p-label">Bill to</p>
        <p class="p-strong">${esc(state.toName) || "Client name"}</p>
        <p class="p-small">${nl2br(state.toAddress)}${state.toEmail ? "<br>" + esc(state.toEmail) : ""}</p>
      </div>
      <dl>
        <div><dt>Issued</dt><dd>${longDate(state.issued)}</dd></div>
        <div><dt>Due</dt><dd>${longDate(state.due)}</dd></div>
        <div class="p-due"><dt>Amount due</dt><dd>${money(t.total)}</dd></div>
      </dl>
    </section>

    <table class="p-table">
      <thead><tr><th>Description</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="4" class="p-empty">Add an item to get started</td></tr>`}</tbody>
    </table>

    <section class="p-totals">
      <div><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${num(state.discount) ? `<div><span>Discount (${num(state.discount)}%)</span><span>- ${money(t.discount)}</span></div>` : ""}
      ${num(state.tax) ? `<div><span>Tax (${num(state.tax)}%)</span><span>${money(t.tax)}</span></div>` : ""}
      <div class="p-grand"><span>Total</span><span>${money(t.total)}</span></div>
    </section>

    ${state.notes ? `<section class="p-notes"><p class="p-label">Notes</p><p>${nl2br(state.notes)}</p></section>` : ""}
  `;
}

// ---------- save ----------
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      savedMsg.classList.add("flash");
      setTimeout(() => savedMsg.classList.remove("flash"), 600);
    } catch {}
  }, 300);
}

function refresh() {
  setCurrency(state.currency);
  updateAmounts();
  renderPreview();
  save();
}

// ---------- events ----------
form.addEventListener("input", (e) => {
  const el = e.target;
  const row = el.closest(".item");
  if (row) {
    state.items[row.dataset.index][el.dataset.field] = el.value;
  } else if (el.name) {
    state[el.name] = el.value;
  }
  refresh();
});
form.addEventListener("submit", (e) => e.preventDefault());

itemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove");
  if (!btn) return;
  state.items.splice(btn.closest(".item").dataset.index, 1);
  renderItems();
  refresh();
});

$("#add-item").addEventListener("click", () => {
  state.items.push({ desc: "", qty: 1, rate: 0 });
  renderItems();
  itemsEl.lastElementChild.querySelector("input").focus();
  refresh();
});

$("#sample-btn").addEventListener("click", () => {
  state = sampleInvoice();
  fillForm();
  refresh();
});

$("#new-btn").addEventListener("click", () => {
  if (!window.confirm("Start a new, empty invoice? The current one will be cleared.")) return;
  try {
    const key = `${STORAGE_KEY}-count`;
    localStorage.setItem(key, String((Number(localStorage.getItem(key)) || 0) + 1));
  } catch {}
  state = blankInvoice();
  fillForm();
  refresh();
});

$("#print-btn").addEventListener("click", () => {
  const original = document.title;
  document.title = `${state.number} ${state.toName || "invoice"}`.trim(); // becomes the PDF file name
  window.print();
  document.title = original;
});

// ---------- start ----------
setCurrency(state.currency);
fillForm();
renderPreview();
