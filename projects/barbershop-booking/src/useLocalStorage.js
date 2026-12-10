import { useEffect, useState } from "react";

/** useState that survives a page refresh. */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage can be blocked (private mode); the app still works for this visit */
    }
  }, [key, value]);

  return [value, setValue];
}
