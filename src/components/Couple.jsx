import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Photo from "./Photo.jsx";
import { FAMILY, PHOTOS } from "../data/weddingData.js";

export default function Couple() {
  return (
    <section className="relative py-24 px-6 text-center overflow-hidden" style={{ background: "linear-gradient(180deg,#fbf6ea,#f3e3bf)" }}>
      <div className="parallax absolute top-10 -right-20 pointer-events-none">
        <div className="ring spin-rev" style={{ position: "relative", width: 300, height: 300 }} />
      </div>
      <Reveal sfx>
        <p className="cinzel text-[#6b0f1a] tracking-widest text-sm">THE BRIDE &amp; GROOM</p>
        <div className="divider my-5 text-xl">❀</div>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-10 max-w-3xl mx-auto">
        <Reveal delay={100}>
          <Tilt className="float3d rounded-2xl p-8 bg-[#fffaf0] shadow-xl border border-[#c9a24a] sheen relative h-full">
            <div className="portrait mx-auto mb-5">
              <Photo src={PHOTOS.groom} alt="M. Ponraj (Ajith)" label="Groom" className="w-full h-full rounded-full" />
            </div>
            <div className="cinzel text-[#c9a24a] text-sm tracking-widest">GROOM</div>
            <h3 className="text-3xl font-bold text-[#6b0f1a] mt-3">M. Ponraj (Ajith), ITI</h3>
            <p className="text-base mt-3">Son of {FAMILY.groomParents}</p>
          </Tilt>
        </Reveal>
        <Reveal delay={250}>
          <Tilt className="float3d rounded-2xl p-8 bg-[#fffaf0] shadow-xl border border-[#c9a24a] sheen relative h-full" style={{ animationDelay: "-3s" }}>
            <div className="portrait mx-auto mb-5">
              <Photo src={PHOTOS.bride} alt="M. Pandeeswari (Pappu)" label="Bride" className="w-full h-full rounded-full" />
            </div>
            <div className="cinzel text-[#c9a24a] text-sm tracking-widest">BRIDE</div>
            <h3 className="text-3xl font-bold text-[#6b0f1a] mt-3">M. Pandeeswari (Pappu)</h3>
            <p className="text-base mt-3">Daughter of {FAMILY.brideParents}</p>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
