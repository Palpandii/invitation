import { useEffect, useState } from "react";

export function useCountdown(target) {
  const calc = () => {
    const d = Math.max(0, target - Date.now());
    return {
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
  }, [target]);
  return t;
}
