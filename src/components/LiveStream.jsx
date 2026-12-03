import Reveal from "./Reveal.jsx";
import Sound from "../utils/sound.js";
import { PlayIcon } from "./Icons.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { LIVE_STREAM_URL } from "../data/weddingData.js";

// Shown only when LIVE_STREAM_URL is set in weddingData.js
export default function LiveStream({ phase }) {
    const { t } = useLang();
    if (!LIVE_STREAM_URL) return null;
    const live = phase === "today";

    return (
        <section className="py-20 px-6 text-center relative overflow-hidden" style={{ background: "linear-gradient(180deg,#3a0a12,#6b0f1a)" }}>
            <Reveal sfx>
                {live && <span className="live-badge"><span className="live-dot" />{t("liveNow")}</span>}
                <p className="cinzel text-[#f0d78c] tracking-widest text-sm mt-4">{t("liveHeading")}</p>
                <div className="divider my-5 text-xl text-[#f0d78c]">✦</div>
                <p className="text-[#fbf6ea] text-xl italic max-w-xl mx-auto">{t("liveSub")}</p>
                <a
                    href={LIVE_STREAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => Sound.click()}
                    className="btn-cta btn-gold inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-full cinzel tracking-wider"
                >
                    <PlayIcon width="20" height="20" /> {t("liveBtn")}
                </a>
            </Reveal>
        </section>
    );
}