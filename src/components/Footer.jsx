import Reveal from "./Reveal.jsx";
import Sound from "../utils/sound.js";
import { ContactButtons } from "./Family.jsx";
import { ShareIcon } from "./Icons.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { COUPLE, CONTACTS } from "../data/weddingData.js";

export default function Footer({ onShare }) {
  const { t, tr } = useLang();
  return (
    <footer className="py-16 px-6 text-center" style={{ background: "#3a0a12", color: "#f3e3bf" }}>
      <Reveal>
        <div className="shimmer cinzel text-2xl font-bold">{t("weInvite")}</div>
      </Reveal>
      <p className="cinzel mt-3 text-sm">{tr(COUPLE.groomShort)} &amp; {tr(COUPLE.brideShort)} · 10.12.2026</p>

      <p className="mt-10 cinzel text-xs tracking-widest text-[#f0d78c]">{t("enquiries").toUpperCase()}</p>
      <div className="mt-4 grid sm:grid-cols-2 gap-5 max-w-lg mx-auto">
        {Object.values(CONTACTS).map((c) => (
          <div key={c.tel} className="footer-contact">
            <div className="text-sm opacity-80">{tr(c.label)}</div>
            <div className="text-lg tabular-nums mb-3">{c.display}</div>
            <ContactButtons contact={c} dark />
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button onClick={onShare} className="btn-cta btn-gold px-6 py-2.5 rounded-full cinzel text-sm tracking-wider inline-flex items-center gap-2">
          <ShareIcon /> {t("share")}
        </button>
        <button
          onClick={() => { Sound.click(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="btn-cta px-5 py-2 rounded-full border border-[#c9a24a] text-[#f0d78c] text-sm cinzel"
        >
          ↑ {t("backToTop")}
        </button>
      </div>

      <p className="mt-10 pt-6 border-t border-[#c9a24a]/30 text-xs tracking-widest cinzel-en opacity-80">
        Developed with ♥ by <span className="text-[#f0d78c] font-semibold">LENOTech</span>
      </p>
    </footer>
  );
}