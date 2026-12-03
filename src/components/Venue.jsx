import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Sound from "../utils/sound.js";
import { PinIcon } from "./Icons.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { VENUES } from "../data/weddingData.js";

export default function Venue() {
  const { t, tr } = useLang();
  return (
    <section id="venues" className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#f3e3bf,#fbf6ea)" }}>
      <div className="max-w-3xl mx-auto">
        <Reveal sfx>
          <h2 className="shimmer cinzel text-center text-2xl font-bold mb-10">{t("venues")}</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {VENUES.map((p, i) => (
            <Reveal key={p.q} delay={i * 150}>
              <Tilt className="rounded-2xl overflow-hidden bg-[#fffaf0] shadow-xl border border-[#c9a24a] h-full flex flex-col sheen relative">
                <div className="map-frame">
                  <iframe
                    title={tr(p.name)}
                    src={"https://maps.google.com/maps?output=embed&z=15&q=" + encodeURIComponent(p.q)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="cinzel text-[#c9a24a] text-xs tracking-widest">{tr(p.tag)}</div>
                  <h3 className="text-xl font-bold text-[#6b0f1a] mt-2">{tr(p.name)}</h3>
                  <p className="text-base mt-1">{tr(p.where)}</p>
                  <a
                    href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => Sound.click()}
                    className="chip chip-light mt-auto self-start"
                    style={{ marginTop: "1.25rem" }}
                  >
                    <PinIcon /> {t("directions")} →
                  </a>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}