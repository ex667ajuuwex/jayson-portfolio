import { describe } from "../weatherCodes";

/** 7-day forecast. Each bar shows that day's low to high against the whole week's range. */
export default function DailyForecast({ data }) {
  const d = data.daily;
  const lo = Math.min(...d.temperature_2m_min);
  const hi = Math.max(...d.temperature_2m_max);
  const span = hi - lo || 1;

  return (
    <section className="panel daily">
      <h2>7-day forecast</h2>
      <ul>
        {d.time.map((t, i) => {
          const { icon: Icon, label } = describe(d.weather_code[i], 1);
          const min = d.temperature_2m_min[i];
          const max = d.temperature_2m_max[i];
          return (
            <li key={t}>
              <span className="day-name">
                {i === 0 ? "Today" : new Date(t + "T00:00").toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="day-cond" title={label}>
                <Icon size={20} />
                <span className="soft small day-rain">{d.precipitation_probability_max[i] ?? 0}%</span>
              </span>
              <span className="soft">{Math.round(min)}°</span>
              <span className="range">
                <span style={{ left: `${((min - lo) / span) * 100}%`, right: `${100 - ((max - lo) / span) * 100}%` }} />
              </span>
              <span>{Math.round(max)}°</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
