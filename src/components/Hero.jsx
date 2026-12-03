import Reveal from "./Reveal.jsx";
import Countdown from "./Countdown.jsx";
import Confetti from "./Confetti.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { COUPLE } from "../data/weddingData.js";

export default function Hero({ guest, time, opened }) {
  const { t, tr } = useLang();
  const celebrating = time.phase !== "before";

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden"
      style={{ background: "radial-gradient(circle at 50% 20%, #fffaf0, #fbf6ea 60%, #f3e3bf)" }}
    >
      {celebrating && opened && <Confetti />}
      <div className="parallax absolute -top-24 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="orbit spin-slow" style={{ position: "relative", width: 560, height: 560, borderColor: "rgba(201,162,74,.35)" }} />
      </div>

      {guest && (
        <Reveal>
          <div className="guest-banner mb-8">
            <span className="cinzel text-[11px] tracking-[.3em] text-[#8a6420]">{t("dear", { name: "" }).trim().toUpperCase()}</span>
            <span className="block text-2xl sm:text-3xl font-bold text-[#6b0f1a] mt-1">{guest}</span>
            <span className="block text-base italic mt-1">{t("personalLine")}</span>
          </div>
        </Reveal>
      )}

      <Reveal><p className="cinzel text-[#6b0f1a] tracking-widest text-sm">{t("weddingInvitation").toUpperCase()}</p></Reveal>
      <Reveal delay={150}>
        <h1 className="shimmer cinzel text-5xl sm:text-7xl font-bold mt-4 leading-tight">
          {tr(COUPLE.groomShort)} <span className="heart">♥</span> {tr(COUPLE.brideShort)}
        </h1>
        <p className="text-[#6b0f1a] mt-4 text-xl italic">
          {tr(COUPLE.groomFull).replace(/\s*\(.*\)/, "")} &amp; {tr(COUPLE.brideFull).replace(/\s*\(.*\)/, "")}
        </p>
      </Reveal>
      <Reveal delay={300} className="mt-12 w-full"><Countdown t={time} /></Reveal>
      <p className="mt-10 text-[#6b0f1a] animate-bounce" aria-hidden="true">↓</p>
    </section>
  );
}