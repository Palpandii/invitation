import { useMemo, useState } from "react";
import { COUPLE } from "../data/weddingData.js";

// Family-only helper page: open  /?make  to create personalised guest links.
// Type one name per line → each gets its own link with Copy + WhatsApp buttons.
export default function LinkMaker() {
    const [names, setNames] = useState("");
    const [lang, setLang] = useState("en");
    const [copied, setCopied] = useState(-1);

    const base = window.location.origin + window.location.pathname;
    const links = useMemo(
        () =>
            names
                .split("\n")
                .map((n) => n.trim())
                .filter(Boolean)
                .slice(0, 200)
                .map((n) => {
                    const p = new URLSearchParams({ to: n });
                    if (lang === "ta") p.set("lang", "ta");
                    return { name: n, url: `${base}?${p.toString()}` };
                }),
        [names, lang, base]
    );

    const msg = (l) =>
        lang === "ta"
            ? `அன்புள்ள ${l.name},\nஅஜித் & பாப்பு திருமணத்திற்குத் தங்களை அன்புடன் அழைக்கிறோம் 💐\n10 டிசம்பர் 2026 · சாத்தூர்\n\n${l.url}`
            : `Dear ${l.name},\nYou're warmly invited to the wedding of Ajith & Paappu 💐\n10 Dec 2026 · Sattur\n\n${l.url}`;

    const copy = async (l, i) => {
        try { await navigator.clipboard.writeText(msg(l)); setCopied(i); setTimeout(() => setCopied(-1), 1600); } catch (e) { }
    };

    return (
        <main className="min-h-screen px-5 py-12" style={{ background: "radial-gradient(circle at 50% 0%, #fffaf0, #f3e3bf)" }}>
            <div className="max-w-2xl mx-auto">
                <p className="cinzel text-center text-[#8a6420] tracking-[.3em] text-xs">FAMILY ONLY</p>
                <h1 className="shimmer cinzel text-center text-3xl font-bold mt-2">Invitation Link Maker</h1>
                <p className="text-center mt-2 italic">
                    {COUPLE.groomShort.en} &amp; {COUPLE.brideShort.en} · each guest sees their own name on the invitation
                </p>

                <div className="rsvp-card rounded-2xl p-6 mt-8">
                    <label className="field">
                        <span>Guest names — one per line</span>
                        <textarea rows={6} value={names} onChange={(e) => setNames(e.target.value)} placeholder={"Ramesh & Family\nSelvi Aunty\nKumar Anna"} />
                    </label>
                    <fieldset className="field">
                        <legend>Invitation language</legend>
                        <div className="seg">
                            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
                            <button type="button" className={lang === "ta" ? "on" : ""} onClick={() => setLang("ta")}>தமிழ்</button>
                        </div>
                    </fieldset>
                </div>

                {links.length > 0 && (
                    <ul className="mt-6 space-y-3">
                        {links.map((l, i) => (
                            <li key={i} className="rsvp-card rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                                <div className="flex-1 min-w-0">
                                    <div className="font-bold text-[#6b0f1a] text-lg">{l.name}</div>
                                    <div className="text-xs truncate opacity-70">{l.url}</div>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <button type="button" className="chip chip-light" onClick={() => copy(l, i)}>{copied === i ? "Copied ✓" : "Copy"}</button>
                                    <a className="chip chip-gold" href={`https://wa.me/?text=${encodeURIComponent(msg(l))}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                                    <a className="chip chip-light" href={l.url} target="_blank" rel="noopener noreferrer">Preview</a>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </main>
    );
}