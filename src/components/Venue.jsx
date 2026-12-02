import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Sound from "../utils/sound.js";
import { VENUES } from "../data/weddingData.js";

export default function Venue() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#f3e3bf,#fbf6ea)" }}>
      <div className="max-w-3xl mx-auto">
        <Reveal sfx>
          <h2 className="shimmer cinzel text-center text-2xl font-bold mb-10">VENUES</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {VENUES.map((p, i) => (
            <Reveal key={p.q} delay={i * 150}>
              <Tilt className="rounded-2xl p-6 bg-[#fffaf0] shadow-xl border border-[#c9a24a] h-full flex flex-col sheen relative">
                <div className="cinzel text-[#c9a24a] text-xs tracking-widest">{p.tag}</div>
                <h3 className="text-xl font-bold text-[#6b0f1a] mt-2">{p.name}</h3>
                <p className="text-base mt-1">{p.where}</p>
                <a
                  href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.click()}
                  className="btn-cta mt-auto pt-5 text-base text-[#6b0f1a] underline underline-offset-4 inline-block self-start"
                >
                  Get Directions →
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
