import Reveal from "./Reveal.jsx";
import Sound from "../utils/sound.js";

export default function Footer() {
  return (
    <footer className="py-16 px-6 text-center" style={{ background: "#3a0a12", color: "#f3e3bf" }}>
      <Reveal>
        <div className="shimmer cinzel text-2xl font-bold">We Cordially Invite You</div>
      </Reveal>
      <p className="cinzel mt-3 text-sm">Ajith &amp; Pappu · 10.12.2026</p>
      <p className="mt-6 text-base">For enquiries: 89250 47995 · 97860 74301</p>
      <button
        onClick={() => { Sound.click(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        className="btn-cta mt-8 px-5 py-2 rounded-full border border-[#c9a24a] text-[#f0d78c] text-sm cinzel"
      >
        ↑ Back to Top
      </button>
      <p className="mt-10 pt-6 border-t border-[#c9a24a]/30 text-xs tracking-widest cinzel opacity-80">
        Developed with ♥ by <span className="text-[#f0d78c] font-semibold">LENOTech</span>
      </p>
    </footer>
  );
}