import { useLang } from "../i18n/LangContext.jsx";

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

// Shows the live countdown, or the "Today" / "Married" message once the Muhurtham arrives
export default function Countdown({ t: time }) {
  const { t } = useLang();

  if (time.phase !== "before") {
    const today = time.phase === "today";
    return (
      <div className="celebrate-card max-w-xl mx-auto rounded-2xl px-6 py-8 text-center relative overflow-hidden sheen">
        <div className="text-3xl mb-2" aria-hidden="true">{today ? "🪔" : "💍"}</div>
        <p className="shimmer-light cinzel text-2xl sm:text-3xl font-bold">{today ? t("todayTitle") : t("marriedTitle")}</p>
        <p className="mt-3 text-[#f3e3bf] text-lg italic">{today ? t("todaySub") : t("marriedSub")}</p>
      </div>
    );
  }

  return (
    <div>
      <p className="cinzel text-[#6b0f1a] tracking-widest text-xs mb-4 opacity-80">{t("countdownTitle")}</p>
      <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-xl mx-auto" role="timer" aria-live="off">
        <Digit value={time.days} label={t("days")} />
        <Digit value={time.hours} label={t("hours")} />
        <Digit value={time.minutes} label={t("minutes")} />
        <Digit value={time.seconds} label={t("seconds")} />
      </div>
    </div>
  );
}