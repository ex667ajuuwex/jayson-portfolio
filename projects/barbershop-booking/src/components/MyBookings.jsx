import { formatDate, formatTime, money, toKey } from "../utils";

export default function MyBookings({ bookings, onCancel, onBook }) {
  const todayKey = toKey(new Date());
  const upcoming = bookings.filter((b) => b.status === "confirmed" && b.date >= todayKey);
  const past = bookings.filter((b) => !upcoming.includes(b));

  if (!bookings.length) {
    return (
      <section className="empty-state">
        <h2>No bookings yet</h2>
        <p className="muted">Your appointments will show up here. They're saved on this device.</p>
        <button className="btn" onClick={onBook}>
          Book now
        </button>
      </section>
    );
  }

  const Row = ({ b }) => (
    <li className={`booking ${b.status}`}>
      <div>
        <p className="booking-title">
          {b.serviceName} <span className="tag">{b.status}</span>
        </p>
        <p className="muted">
          {formatDate(b.date, { weekday: "short", month: "short", day: "numeric" })} · {formatTime(b.start)} · {b.staff}
        </p>
      </div>
      <div className="booking-right">
        <span className="booking-ref">{b.ref}</span>
        <span>{money(b.price)}</span>
        {b.status === "confirmed" && b.date >= todayKey && (
          <button
            className="link-btn"
            onClick={() => {
              if (window.confirm(`Cancel your ${b.serviceName} on ${formatDate(b.date)}?`)) onCancel(b.ref);
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </li>
  );

  return (
    <section>
      <h2 className="panel-title">Upcoming</h2>
      {upcoming.length ? (
        <ul className="booking-list">
          {upcoming.map((b) => (
            <Row key={b.ref} b={b} />
          ))}
        </ul>
      ) : (
        <p className="muted">Nothing coming up.</p>
      )}
      {past.length > 0 && (
        <>
          <h2 className="panel-title mt">History</h2>
          <ul className="booking-list">
            {past.map((b) => (
              <Row key={b.ref} b={b} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
