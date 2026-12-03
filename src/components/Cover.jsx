import Tilt from "./Tilt.jsx";
import { Particles, Petals, Sparks } from "./Effects.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { COUPLE } from "../data/weddingData.js";

export default function Cover({ stage, onOpen, guest }) {
  const { t, tr } = useLang();
  return (
    <div
      className={"cover fixed inset-0 z-40 flex items-center justify-center p-6 overflow-hidden " + (stage === 2 ? "hide" : "")}
      style={{ background: "radial-gradient(circle at 50% 30%, #9a1f30, #3a0a12 75%)" }}
    >
      <Particles />
      <Petals />
      <div className="orbit spin-slow" style={{ width: 520, height: 520, top: "50%", left: "50%", marginLeft: -260, marginTop: -260 }} />
      <div className="orbit spin-rev" style={{ width: 380, height: 380, top: "50%", left: "50%", marginLeft: -190, marginTop: -190 }} />
      <div className="persp w-full max-w-sm relative z-10">
        <div className={"card3d " + (stage >= 1 ? "opened" : "")}>
          <Tilt
            className="rounded-2xl p-8 text-center shadow-2xl sheen relative float3d"
            style={{
              background: "linear-gradient(160deg,#fffaf0,#f3e3bf)",
              border: "3px solid var(--gold)",
              boxShadow: "0 30px 60px rgba(0,0,0,.45), inset 0 0 0 6px #fbf6ea, inset 0 0 0 7px var(--gold)",
            }}
          >
            <span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" />
            <span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" />

            {guest ? (
              <div className="guest-tag mb-4">
                <span className="guest-dear">{t("dear", { name: "" }).trim()}</span>
                <span className="guest-name">{guest}</span>
              </div>
            ) : (
              <p className="text-[#6b0f1a] text-base italic">{t("blessing")}</p>
            )}

            <h1 className="shimmer cinzel text-3xl font-bold my-4">{t("weddingInvitation")}</h1>
            <p className="cinzel text-[#6b0f1a] text-lg">{tr(COUPLE.groomFull)} ♥ {tr(COUPLE.brideFull)}</p>
            <div className="divider my-4 text-xl">✦</div>
            <p className="cinzel text-2xl text-[#6b0f1a]">{COUPLE.dateShort}</p>
            <p className="text-base mt-1">{tr(COUPLE.weekday)}</p>
            <button
              onClick={onOpen}
              disabled={stage >= 1}
              className="btn-cta btn-gold mt-7 px-7 py-3 rounded-full cinzel tracking-wider"
            >
              {t("openInvitation")}
            </button>
          </Tilt>
        </div>
        <p className="text-center text-[#f3e3bf] text-sm mt-6 opacity-80">
          {guest ? t("personalLine") : t("welcome")}
        </p>
      </div>
      {stage >= 1 && <Sparks id="burst" />}
    </div>
  );
}