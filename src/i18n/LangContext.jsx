import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { STRINGS } from "./strings.js";

const LangContext = createContext(null);

// Priority: ?lang=ta in the link → last choice on this device → English
const initialLang = () => {
    try {
        const q = new URLSearchParams(window.location.search).get("lang");
        if (q === "ta" || q === "en") return q;
        const saved = localStorage.getItem("wi-lang");
        if (saved === "ta" || saved === "en") return saved;
    } catch (e) { }
    return "en";
};

export function LangProvider({ children }) {
    const [lang, setLang] = useState(initialLang);

    useEffect(() => {
        document.documentElement.lang = lang;
        try { localStorage.setItem("wi-lang", lang); } catch (e) { }
    }, [lang]);

    // t("key", { name: "Ravi" }) → UI string with placeholders filled
    const t = useCallback((key, vars) => {
        let s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
        if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.split("{" + k + "}").join(v); });
        return s;
    }, [lang]);

    // tr({ en, ta }) → picks the current language (plain strings pass through)
    const tr = useCallback((v) => (v && typeof v === "object" ? v[lang] ?? v.en : v), [lang]);

    const toggle = useCallback(() => setLang((l) => (l === "en" ? "ta" : "en")), []);

    const value = useMemo(() => ({ lang, setLang, toggle, t, tr }), [lang, toggle, t, tr]);
    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);