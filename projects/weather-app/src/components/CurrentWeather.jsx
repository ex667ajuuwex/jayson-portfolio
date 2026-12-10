import { Droplets, Gauge, Sunrise, Sunset, Thermometer, Umbrella, Wind, SunMedium } from "lucide-react";
import { describe } from "../weatherCodes";

const time = (iso) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

export default function CurrentWeather({ city, data, unit, stale }) {
  const c = data.current;
  const today = data.daily;
  const { label, icon: Icon } = describe(c.weather_code, c.is_day);
  const local = new Date(c.time).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const speed = data.current_units.wind_speed_10m;

  const stats = [
    { icon: Thermometer, label: "Feels like", value: `${Math.round(c.apparent_temperature)}°` },
    { icon: Droplets, label: "Humidity", value: `${c.relative_humidity_2m}%` },
    { icon: Wind, label: "Wind", value: `${Math.round(c.wind_speed_10m)} ${speed}` },
    { icon: Umbrella, label: "Chance of rain", value: `${today.precipitation_probability_max[0] ?? 0}%` },
    { icon: SunMedium, label: "UV index", value: Math.round(today.uv_index_max[0] ?? 0) },
    { icon: Gauge, label: "Pressure", value: `${Math.round(c.pressure_msl)} hPa` },
    { icon: Sunrise, label: "Sunrise", value: time(today.sunrise[0]) },
    { icon: Sunset, label: "Sunset", value: time(today.sunset[0]) },
  ];

  return (
    <section className={`panel current ${stale ? "is-stale" : ""}`}>
      <div className="current-main">
        <div>
          <h1 className="city">{city.name}</h1>
          <p className="soft">{city.region}</p>
          <p className="soft small">{local} · local time {new Date(c.time).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</p>
        </div>
        <div className="now">
          <Icon className="now-icon" strokeWidth={1.5} />
          <div>
            <p className="temp">
              {Math.round(c.temperature_2m)}
              <span>°{unit}</span>
            </p>
            <p className="condition">{label}</p>
            <p className="soft small">
              H {Math.round(today.temperature_2m_max[0])}° · L {Math.round(today.temperature_2m_min[0])}°
            </p>
          </div>
        </div>
      </div>
      <ul className="stats">
        {stats.map((s) => (
          <li key={s.label}>
            <s.icon size={18} />
            <span className="soft small">{s.label}</span>
            <strong>{s.value}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
