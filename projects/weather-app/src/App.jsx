import { useCallback, useEffect, useState } from "react";
import { LocateFixed, RefreshCw } from "lucide-react";
import { getForecast } from "./api";
import { describe } from "./weatherCodes";
import SearchBox from "./components/SearchBox";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";

const DEFAULT_CITY = { id: 2643743, name: "London", region: "England, United Kingdom", lat: 51.50853, lon: -0.12574 };

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

export default function App() {
  const [city, setCity] = useState(() => load("skycast-city", DEFAULT_CITY));
  const [recent, setRecent] = useState(() => load("skycast-recent", []));
  const [unit, setUnit] = useState(() => load("skycast-unit", "C"));
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus("loading");
    getForecast(city, unit, ctrl.signal)
      .then((d) => {
        setData(d);
        setStatus("ready");
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setError(e.message || "Something went wrong");
        setStatus("error");
      });
    save("skycast-city", city);
    save("skycast-unit", unit);
    return () => ctrl.abort();
  }, [city, unit, reload]);

  const pick = useCallback((c) => {
    setCity(c);
    setRecent((list) => {
      const next = [c, ...list.filter((x) => x.id !== c.id)].slice(0, 5);
      save("skycast-recent", next);
      return next;
    });
  }, []);

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setError("Location isn't available in this browser.");
      setStatus("error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => pick({ id: "me", name: "My location", region: "Based on your device", lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => {
        setError("Location permission was denied. Search for a city instead.");
        setStatus("error");
      },
      { timeout: 10000 }
    );
  };

  const theme = data ? describe(data.current.weather_code, data.current.is_day).theme : "clear";

  return (
    <div className={`app theme-${theme}`}>
      <div className="wrap">
        <header className="top">
          <div className="logo">Skycast</div>
          <SearchBox onPick={pick} />
          <div className="top-actions">
            <button className="icon-btn" onClick={useMyLocation} title="Use my location" aria-label="Use my location">
              <LocateFixed size={18} />
            </button>
            <div className="unit-toggle" role="group" aria-label="Temperature unit">
              {["C", "F"].map((u) => (
                <button key={u} className={unit === u ? "is-on" : ""} onClick={() => setUnit(u)} aria-pressed={unit === u}>
                  °{u}
                </button>
              ))}
            </div>
          </div>
        </header>

        {recent.length > 0 && (
          <div className="recent" aria-label="Recent searches">
            {recent.map((c) => (
              <button key={c.id} className={`chip ${c.id === city.id ? "is-on" : ""}`} onClick={() => pick(c)}>
                {c.name}
              </button>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="error-box">
            <p>{error}</p>
            <button className="chip" onClick={() => setReload((n) => n + 1)}>
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {status !== "error" && (
          <main className={`layout ${status === "loading" && !data ? "is-loading" : ""}`} aria-busy={status === "loading"}>
            {data ? (
              <>
                <CurrentWeather city={city} data={data} unit={unit} stale={status === "loading"} />
                <HourlyForecast data={data} />
                <DailyForecast data={data} />
              </>
            ) : (
              <>
                <div className="panel skeleton tall" />
                <div className="panel skeleton" />
                <div className="panel skeleton" />
              </>
            )}
          </main>
        )}

        <footer className="footer">
          Live data from Open-Meteo · Demo project by Jayson Rusia · React, fetch API, async state · <a href="/">Back to portfolio</a>
        </footer>
      </div>
    </div>
  );
}
