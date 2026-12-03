import { useEffect, useState } from "react";

// phase: "before" (counting down) → "today" (Muhurtham day) → "married" (day after onwards)
export function useCountdown(target, celebrateUntil) {
  const calc = () => {
    const now = Date.now();
    const d = Math.max(0, target - now);
    let phase = "before";
    if (d === 0) phase = now < celebrateUntil ? "today" : "married";
    return {
      phase,
      days: Math.floor(d / 864e5),
      hours: Math.floor(d / 36e5) % 24,
      minutes: Math.floor(d / 6e4) % 60,
      seconds: Math.floor(d / 1e3) % 60,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target, celebrateUntil]);
  return t;
}