import { TARGET } from "../data/weddingData.js";
import { useCountdown } from "../hooks/useCountdown.js";

function Digit({ value, label }) {
  return (
    <div className="tilt-box rounded-xl py-4 text-center shadow-lg glow relative overflow-hidden sheen"
      style={{ background: "linear-gradient(160deg,#6b0f1a,#3a0a12)", border: "1px solid var(--gold)" }}>
      <div key={value} className="flip cinzel text-2xl sm:text-3xl text-[#f0d78c] font-bold">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-[10px] sm:text-xs text-[#f3e3bf] tracking-wider mt-1">{label}</div>
    </div>
  );
}

export default function Countdown() {
  const t = useCountdown(TARGET);
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto">
      <Digit value={t.days} label="Days" />
      <Digit value={t.hours} label="Hours" />
      <Digit value={t.minutes} label="Minutes" />
      <Digit value={t.seconds} label="Seconds" />
    </div>
  );
}
