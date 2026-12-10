export default function TimeSlots({ slots, selected, onSelect }) {
  const free = slots.filter((s) => s.available).length;

  if (!free) {
    return <p className="empty">No free times left on this day. Please try another date.</p>;
  }

  const groups = [
    { label: "Morning", items: slots.filter((s) => s.start < 12 * 60) },
    { label: "Afternoon", items: slots.filter((s) => s.start >= 12 * 60) },
  ].filter((g) => g.items.length);

  return (
    <div className="slots">
      <p className="hint">{free} times available</p>
      {groups.map((g) => (
        <div key={g.label} className="slot-group">
          <p className="slot-label">{g.label}</p>
          <div className="slot-grid">
            {g.items.map((s) => (
              <button
                key={s.start}
                type="button"
                disabled={!s.available}
                title={s.reason === "booked" ? "Already booked" : s.reason === "past" ? "Too late to book" : ""}
                className={`slot ${selected === s.start ? "is-selected" : ""}`}
                onClick={() => onSelect(s.start)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
