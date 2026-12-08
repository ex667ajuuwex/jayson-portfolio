import { useEffect, useState } from "react";
import { profile } from "../data/resume";

// Live clock in Jayson's timezone
export default function LocalTime({ className = "" }) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: profile.timezone,
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className={`tabular-nums ${className}`}>{time}</span>;
}
