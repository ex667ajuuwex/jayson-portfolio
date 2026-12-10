import { Droplet } from "lucide-react";
import { describe } from "../weatherCodes";

/** The next 24 hours, with a small temperature line drawn above the cards. */
export default function HourlyForecast({ data }) {
  const { hourly, current } = data;
  const nowHour = current.time.slice(0, 13); // "2026-12-10T14"
  const start = Math.max(0, hourly.time.findIndex((t) => t.slice(0, 13) === nowHour));
  const hours = hourly.time.slice(start, start + 24).map((t, i) => ({
    t,
    temp: hourly.temperature_2m[start + i],
    code: hourly.weather_code[start + i],
    rain: hourly.precipitation_probability[start + i],
    day: hourly.is_day[start + i],
  }));

  const temps = hours.map((h) => h.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const COL = 72;
  const H = 54;
  const y = (v) => 8 + (1 - (v - min) / (max - min || 1)) * (H - 16);
  const points = hours.map((h, i) => `${i * COL + COL / 2},${y(h.temp)}`).join(" ");

  return (
    <section className="panel hourly">
      <h2>Next 24 hours</h2>
      <div className="hourly-scroll">
        <div className="hourly-track" style={{ width: hours.length * COL }}>
          <svg className="hourly-line" width={hours.length * COL} height={H} aria-hidden="true">
            <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            {hours.map((h, i) => (
              <circle key={h.t} cx={i * COL + COL / 2} cy={y(h.temp)} r="3" fill="currentColor" />
            ))}
          </svg>
          <ol className="hours">
            {hours.map((h, i) => {
              const { icon: Icon, label } = describe(h.code, h.day);
              return (
                <li key={h.t} style={{ width: COL }}>
                  <span className="hour-temp">{Math.round(h.temp)}°</span>
                  <Icon size={22} aria-label={label} />
                  <span className={`hour-rain ${h.rain >= 40 ? "is-wet" : ""}`}>
                    <Droplet size={11} /> {h.rain ?? 0}%
                  </span>
                  <span className="soft small">{i === 0 ? "Now" : new Date(h.t).toLocaleTimeString("en-US", { hour: "numeric" })}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
