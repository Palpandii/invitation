import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { FAMILY } from "../data/weddingData.js";

const cards = [
  {
    top: "WITH BEST COMPLIMENTS FROM",
    lines: ["Mr. N. Murugan", "Mrs. M. Muneeswari"],
    sub: ["Groom's Brothers", FAMILY.groomBrothers, "Mettamalai · Mobile: 89250 47995"],
  },
  {
    top: "WITH WARM REGARDS FROM",
    lines: ["Mr. K. Marisamy", "Mrs. M. Sundari"],
    sub: ["Mettamalai · Mobile: 97860 74301"],
  },
];

export default function Family() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#fbf6ea" }}>
      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <Reveal key={i} delay={i * 150}>
            <Tilt className="rounded-2xl p-8 text-center bg-[#fffaf0] border-2 border-[#c9a24a] shadow-lg h-full sheen relative">
              <p className="cinzel text-[#6b0f1a] tracking-widest text-xs">{c.top}</p>
              {c.lines.map((l) => (
                <p key={l} className="text-2xl font-bold mt-2 text-[#6b0f1a]">{l}</p>
              ))}
              {c.sub.map((s, j) => (
                <p key={j} className={j === 0 ? "text-base mt-4 font-semibold" : "mt-1 text-base"}>{s}</p>
              ))}
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
