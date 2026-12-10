import { money } from "../utils";

export default function ServiceList({ services, selected, onSelect }) {
  return (
    <>
      <h2 className="panel-title">Choose a service</h2>
      <div className="service-grid">
        {services.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`service ${selected === s.id ? "is-selected" : ""}`}
            onClick={() => onSelect(s.id)}
          >
            <span className="service-top">
              <span className="service-name">{s.name}</span>
              <span className="service-price">{money(s.price)}</span>
            </span>
            <span className="service-desc">{s.desc}</span>
            <span className="service-time">{s.minutes} min</span>
          </button>
        ))}
      </div>
    </>
  );
}
