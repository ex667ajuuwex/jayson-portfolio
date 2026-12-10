import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, todayISO, uid } from "../data";

export default function TransactionForm({ defaultDate, onClose, onSave }) {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("groceries");
  const [date, setDate] = useState(defaultDate);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const amountRef = useRef(null);

  const cats = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  useEffect(() => {
    amountRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const switchType = (t) => {
    setType(t);
    setCategory(t === "expense" ? "groceries" : "salary");
  };

  const submit = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!value || value <= 0) return setError("Enter an amount greater than 0.");
    if (!date) return setError("Pick a date.");
    if (date > todayISO()) return setError("The date can't be in the future.");
    onSave({ id: uid(), type, amount: Math.round(value * 100) / 100, category, date, note: note.trim() });
  };

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-head">
          <h2 id="form-title">New transaction</h2>
          <button type="button" className="icon-btn ghost" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="segmented" role="radiogroup" aria-label="Type">
          {["expense", "income"].map((t) => (
            <button key={t} type="button" role="radio" aria-checked={type === t} className={type === t ? "is-on" : ""} onClick={() => switchType(t)}>
              {t === "expense" ? "Expense" : "Income"}
            </button>
          ))}
        </div>

        <label className="field">
          <span>Amount (USD)</span>
          <input
            ref={amountRef}
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
          />
        </label>

        <div className="field">
          <span>Category</span>
          <div className="cat-grid">
            {cats.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`cat-pick ${category === c.id ? "is-on" : ""}`}
                style={{ "--c": c.color }}
                onClick={() => setCategory(c.id)}
              >
                <c.icon size={16} />
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row">
          <label className="field">
            <span>Date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            <span>Note</span>
            <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Coffee with Sam" maxLength={60} />
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn primary block" type="submit">
          Save transaction
        </button>
      </form>
    </div>
  );
}
