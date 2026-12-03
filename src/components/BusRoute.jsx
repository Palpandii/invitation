import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { BUS_ROUTES } from "../data/weddingData.js";

// Renders "{from}" style placeholders with the place names in bold
function RichText({ text, vars }) {
  const parts = text.split(/(\{\w+\})/g);
  return parts.map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/);
    return m ? <b key={i} className="text-[#6b0f1a]">{vars[m[1]]}</b> : part;
  });
}

function Route({ from, to, stop }) {
  const { t, tr, lang } = useLang();
  const names = { from: tr(from), to: tr(to), stop: tr(stop) };
  return (
    <Tilt className="rounded-2xl p-6 bg-[#fffaf0] shadow-xl border border-[#c9a24a] sheen relative h-full">
      <div className="cinzel text-[#c9a24a] text-xs tracking-widest">
        {lang === "en" ? t("busFrom", { from: names.from.toUpperCase() }) : t("busFrom", { from: names.from })}
      </div>
      <p className="text-lg mt-2">
        <RichText text={t("busText")} vars={names} />
      </p>

      <div className="route mt-6" aria-hidden="true">
        <div className="route-line" />
        <span className="bus">🚌</span>
        <div className="route-stops">
          <div className="stop"><span className="dot" /><span className="cinzel">{names.from}</span></div>
          <div className="stop stop-main"><span className="dot dot-main" /><span className="cinzel">{names.stop}</span><small>{t("getDown")}</small></div>
          <div className="stop"><span className="dot" /><span className="cinzel">{names.to}</span></div>
        </div>
      </div>
    </Tilt>
  );
}

export default function BusRoute() {
  const { t } = useLang();
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#fbf6ea" }}>
      <div className="max-w-3xl mx-auto">
        <Reveal sfx>
          <h2 className="shimmer cinzel text-center text-2xl font-bold">{t("busHeading")}</h2>
          <p className="text-center mt-3 text-lg italic">{t("busSub")}</p>
          <div className="divider my-5 text-xl">✦</div>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {BUS_ROUTES.map((r, i) => (
            <Reveal key={r.id} delay={i * 150}>
              <Route {...r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}