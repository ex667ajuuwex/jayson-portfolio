import { formatDate, formatTime, money } from "../utils";

export default function Summary({ service, date, start }) {
  return (
    <aside className="summary">
      <p className="summary-title">Your appointment</p>
      <dl>
        <div>
          <dt>Service</dt>
          <dd>{service ? service.name : "Not chosen yet"}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{date ? formatDate(date) : "Not chosen yet"}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{start !== null && service ? `${formatTime(start)} to ${formatTime(start + service.minutes)}` : "Not chosen yet"}</dd>
        </div>
      </dl>
      <div className="summary-total">
        <span>Total (pay at the shop)</span>
        <strong>{service ? money(service.price) : "$0"}</strong>
      </div>
    </aside>
  );
}
