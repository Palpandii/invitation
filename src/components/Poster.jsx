import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Photo from "./Photo.jsx";
import Sound from "../utils/sound.js";
import { PHOTOS } from "../data/weddingData.js";
import { useLang } from "../i18n/LangContext.jsx";

export default function Poster() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="py-20 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#f3e3bf,#fbf6ea)" }}>
      <Reveal sfx>
        <p className="cinzel text-center text-[#6b0f1a] tracking-widest text-sm">{t("posterHeading")}</p>
        <div className="divider my-5 text-xl">❀</div>
      </Reveal>
      <Reveal delay={150}>
        <div className="max-w-sm mx-auto">
          <Tilt className="poster-frame sheen relative float3d">
            <button
              type="button"
              className="block w-full p-0 border-0 bg-transparent cursor-zoom-in"
              onClick={() => { Sound.click(); setOpen(true); }}
              aria-label="View invitation poster full screen"
            >
              <Photo src={PHOTOS.poster} alt="Ajith weds Paappu — 10.12.2026" label="Poster" className="poster-img" />
            </button>
          </Tilt>
          <p className="text-center text-sm mt-4 italic opacity-80">{t("tapPoster")}</p>
        </div>
      </Reveal>

      {open && (
        <div className="lightbox" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Invitation poster">
          <button type="button" className="lb-btn lb-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
          <div className="lb-frame" onClick={(e) => e.stopPropagation()}>
            <Photo src={PHOTOS.poster} alt="Ajith weds Paappu — 10.12.2026" label="Poster" className="lb-img" />
          </div>
        </div>
      )}
    </section>
  );
}