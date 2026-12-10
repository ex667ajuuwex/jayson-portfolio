import { formatDate, formatTime, money } from "../utils";

export default function Confirmation({ booking, onNew, onViewAll }) {
  if (!booking) return null;
  return (
    <section className="confirm">
      <div className="confirm-icon" aria-hidden="true">✓</div>
      <h2>You're booked, {booking.name.split(" ")[0]}!</h2>
      <p className="muted">Show this reference at the shop.</p>
      <p className="ref">{booking.ref}</p>
      <dl className="confirm-list">
        <div>
          <dt>Service</dt>
          <dd>{booking.serviceName}</dd>
        </div>
        <div>
          <dt>When</dt>
          <dd>
            {formatDate(booking.date)}, {formatTime(booking.start)}
          </dd>
        </div>
        <div>
          <dt>With</dt>
          <dd>{booking.staff}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{money(booking.price)}</dd>
        </div>
      </dl>
      <div className="actions center">
        <button className="btn ghost" onClick={onViewAll}>
          View my bookings
        </button>
        <button className="btn" onClick={onNew}>
          Book another
        </button>
      </div>
    </section>
  );
}
