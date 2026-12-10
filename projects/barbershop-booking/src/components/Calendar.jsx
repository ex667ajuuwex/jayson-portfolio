import { useState } from "react";
import { isBookableDay, startOfDay, toKey } from "../utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({ selected, onSelect }) {
  const today = startOfDay(new Date());
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const canGoBack = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const lastBookable = new Date(today);
  lastBookable.setDate(lastBookable.getDate() + 30);
  const canGoNext = new Date(year, month + 1, 1) <= lastBookable;

  return (
    <div className="calendar">
      <div className="cal-head">
        <button type="button" className="icon-btn" disabled={!canGoBack} onClick={() => setView(new Date(year, month - 1, 1))} aria-label="Previous month">
          ‹
        </button>
        <p>{view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
        <button type="button" className="icon-btn" disabled={!canGoNext} onClick={() => setView(new Date(year, month + 1, 1))} aria-label="Next month">
          ›
        </button>
      </div>
      <div className="cal-grid" role="grid">
        {WEEKDAYS.map((w) => (
          <span key={w} className="cal-weekday">
            {w}
          </span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const key = toKey(d);
          const ok = isBookableDay(d, today);
          return (
            <button
              key={key}
              type="button"
              disabled={!ok}
              className={`cal-day ${selected === key ? "is-selected" : ""} ${toKey(today) === key ? "is-today" : ""}`}
              onClick={() => onSelect(key)}
              aria-pressed={selected === key}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="hint">Open Monday to Saturday, 9:00 AM to 6:00 PM. Closed Sundays.</p>
    </div>
  );
}
