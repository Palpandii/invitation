import Reveal from "./Reveal.jsx";
import Countdown from "./Countdown.jsx";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden"
      style={{ background: "radial-gradient(circle at 50% 20%, #fffaf0, #fbf6ea 60%, #f3e3bf)" }}
    >
      <div className="parallax absolute -top-24 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="ring spin-slow" style={{ position: "relative", width: 560, height: 560, borderColor: "rgba(201,162,74,.35)" }} />
      </div>
      <Reveal><p className="cinzel text-[#6b0f1a] tracking-widest text-sm">WEDDING INVITATION</p></Reveal>
      <Reveal delay={150}>
        <h1 className="shimmer cinzel text-5xl sm:text-7xl font-bold mt-4 leading-tight">Ajith ♥ Pappu</h1>
        <p className="text-[#6b0f1a] mt-4 text-xl italic">M. Ponraj &amp; M. Pandeeswari</p>
      </Reveal>
      <Reveal delay={300} className="mt-12 w-full"><Countdown /></Reveal>
      <p className="mt-10 text-[#6b0f1a] animate-bounce">↓</p>
    </section>
  );
}
