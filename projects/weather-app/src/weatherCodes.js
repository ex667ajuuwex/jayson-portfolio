import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from "lucide-react";

/** Turns an Open-Meteo WMO weather code into a label, an icon and a background theme. */
export function describe(code, isDay = 1) {
  if (code === 0) return { label: "Clear sky", icon: isDay ? Sun : Moon, theme: isDay ? "clear" : "night" };
  if (code === 1) return { label: "Mainly clear", icon: isDay ? Sun : Moon, theme: isDay ? "clear" : "night" };
  if (code === 2) return { label: "Partly cloudy", icon: isDay ? CloudSun : CloudMoon, theme: isDay ? "cloudy" : "night" };
  if (code === 3) return { label: "Overcast", icon: Cloud, theme: isDay ? "overcast" : "night" };
  if (code === 45 || code === 48) return { label: "Fog", icon: CloudFog, theme: "overcast" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", icon: CloudDrizzle, theme: "rain" };
  if (code >= 61 && code <= 67) return { label: code >= 65 ? "Heavy rain" : "Rain", icon: CloudRain, theme: "rain" };
  if (code >= 71 && code <= 77) return { label: "Snow", icon: CloudSnow, theme: "snow" };
  if (code >= 80 && code <= 82) return { label: "Rain showers", icon: CloudRain, theme: "rain" };
  if (code === 85 || code === 86) return { label: "Snow showers", icon: CloudSnow, theme: "snow" };
  if (code >= 95) return { label: "Thunderstorm", icon: CloudLightning, theme: "storm" };
  return { label: "Unknown", icon: Cloud, theme: "overcast" };
}
