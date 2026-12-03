import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Photo from "./Photo.jsx";
import Sound from "../utils/sound.js";
import { PHOTOS } from "../data/weddingData.js";
import { useLang } from "../i18n/LangContext.jsx";

export default function Gallery() {
  const [open, setOpen] = useState(null); // index of photo shown full screen
  const { t } = useLang();

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % PHOTOS.gallery.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + PHOTOS.gallery.length) % PHOTOS.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const show = (i) => { Sound.click(); setOpen(i); };
  const step = (d) => { Sound.click(); setOpen((i) => (i + d + PHOTOS.gallery.length) % PHOTOS.gallery.length); };

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#fbf6ea,#f3e3bf)" }}>
      <div className="max-w-4xl mx-auto">
        <Reveal sfx>
          <p className="cinzel text-center text-[#6b0f1a] tracking-widest text-sm">{t("moments")}</p>
          <div className="divider my-5 text-xl">❀</div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
          {PHOTOS.gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 120}>
              <Tilt className="rounded-xl overflow-hidden border-2 border-[#c9a24a] shadow-lg sheen relative bg-[#fffaf0]">
                <button type="button" onClick={() => show(i)} className="block w-full p-0 border-0 bg-transparent" aria-label={`Open photo ${i + 1}`}>
                  <Photo src={src} alt={`Ajith & Paappu — photo ${i + 1}`} label={t("photo", { n: i + 1 })} className="gal-img" />
                </button>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" className="lb-btn lb-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
          <div onClick={(e) => e.stopPropagation()} className="lb-frame">
            <Photo src={PHOTOS.gallery[open]} alt={`Ajith & Paappu — photo ${open + 1}`} label={t("photo", { n: open + 1 })} className="lb-img" />
          </div>
          <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
        </div>
      )}
    </section>
  );
}