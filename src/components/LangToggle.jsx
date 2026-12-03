import { useLang } from "../i18n/LangContext.jsx";
import Sound from "../utils/sound.js";

// Segmented EN | தமிழ் pill, fixed top-right (visible on the cover too)
export default function LangToggle() {
    const { lang, setLang, t } = useLang();
    const pick = (l) => { if (l !== lang) { Sound.click(); setLang(l); } };
    return (
        <div className="lang-toggle" role="group" aria-label={t("langLabel")}>
            <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => pick("en")}>EN</button>
            <button type="button" className={"ta " + (lang === "ta" ? "on" : "")} aria-pressed={lang === "ta"} onClick={() => pick("ta")}>தமிழ்</button>
        </div>
    );
}