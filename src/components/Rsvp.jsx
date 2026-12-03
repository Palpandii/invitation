import { useState } from "react";
import Reveal from "./Reveal.jsx";
import Sound from "../utils/sound.js";
import { ChatIcon } from "./Icons.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { CONTACTS } from "../data/weddingData.js";

// RSVP before the wedding, "Send your wishes" after — no backend needed:
// the form builds a neat message and opens WhatsApp to the chosen family.
export default function Rsvp({ guest, phase }) {
    const { t, tr } = useLang();
    const wishesOnly = phase !== "before";

    const [name, setName] = useState(guest || "");
    const [attend, setAttend] = useState("yes");
    const [count, setCount] = useState(2);
    const [side, setSide] = useState("bride");
    const [wish, setWish] = useState("");
    const [error, setError] = useState("");

    const submit = (e) => {
        e.preventDefault();
        const n = name.trim();
        if (!n) { setError(t("nameRequired")); return; }
        setError("");
        Sound.chime();

        const lines = wishesOnly
            ? [`*${t("wishMsgHead")}* 💐`, "", `${t("rsvpMsgName")}: ${n}`, wish.trim() && `${t("rsvpMsgWish")}: ${wish.trim()}`]
            : [
                `*${t("rsvpMsgHead")}* 💐`,
                "",
                `${t("rsvpMsgName")}: ${n}`,
                `${t("rsvpMsgAttending")}: ${attend === "yes" ? t("yes") : t("no")}`,
                attend === "yes" && `${t("rsvpMsgGuests")}: ${count}`,
                wish.trim() && `${t("rsvpMsgWish")}: ${wish.trim()}`,
            ];
        const text = lines.filter(Boolean).join("\n");
        window.open(`https://wa.me/${CONTACTS[side].wa}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    };

    return (
        <section id="rsvp" className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#fbf6ea,#f3e3bf)" }}>
            <div className="max-w-xl mx-auto">
                <Reveal sfx>
                    <h2 className="shimmer cinzel text-center text-2xl font-bold">{wishesOnly ? t("wishesHeading") : t("rsvpHeading")}</h2>
                    <div className="divider my-5 text-xl">❀</div>
                    <p className="text-center text-lg italic">{wishesOnly ? t("wishesSub") : t("rsvpSub")}</p>
                </Reveal>

                <Reveal delay={150}>
                    <form onSubmit={submit} className="rsvp-card mt-10 rounded-2xl p-6 sm:p-8" noValidate>
                        <label className="field">
                            <span>{t("yourName")}</span>
                            <input
                                type="text"
                                value={name}
                                maxLength={60}
                                placeholder={t("namePh")}
                                onChange={(e) => setName(e.target.value)}
                                aria-invalid={!!error}
                                autoComplete="name"
                            />
                            {error && <em className="field-error" role="alert">{error}</em>}
                        </label>

                        {!wishesOnly && (
                            <>
                                <fieldset className="field">
                                    <legend>{t("attending")}</legend>
                                    <div className="seg">
                                        {["yes", "no"].map((v) => (
                                            <button key={v} type="button" className={attend === v ? "on" : ""} aria-pressed={attend === v} onClick={() => setAttend(v)}>
                                                {v === "yes" ? t("yes") : t("no")}
                                            </button>
                                        ))}
                                    </div>
                                </fieldset>

                                {attend === "yes" && (
                                    <div className="field">
                                        <span>{t("guests")}</span>
                                        <div className="stepper">
                                            <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label="−">−</button>
                                            <output aria-live="polite">{count}</output>
                                            <button type="button" onClick={() => setCount((c) => Math.min(20, c + 1))} aria-label="+">+</button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        <fieldset className="field">
                            <legend>{t("sendTo")}</legend>
                            <div className="seg">
                                {Object.keys(CONTACTS).map((k) => (
                                    <button key={k} type="button" className={side === k ? "on" : ""} aria-pressed={side === k} onClick={() => setSide(k)}>
                                        {tr(CONTACTS[k].label)}
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <label className="field">
                            <span>{t("wishes")}</span>
                            <textarea rows={3} maxLength={400} value={wish} placeholder={t("wishesPh")} onChange={(e) => setWish(e.target.value)} />
                        </label>

                        <button type="submit" className="btn-cta btn-gold w-full mt-2 py-3 rounded-full cinzel tracking-wider inline-flex items-center justify-center gap-2">
                            <ChatIcon width="18" height="18" /> {t("sendWhatsApp")}
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}