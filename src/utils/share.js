// Share the invitation: native share sheet on phones, clipboard copy as fallback.
// The guest's personal name (?to=) is removed so forwarded links stay generic;
// the current language is kept.
export const shareUrl = (lang) => {
    const u = new URL(window.location.origin + window.location.pathname);
    if (lang === "ta") u.searchParams.set("lang", "ta");
    return u.toString();
};

export async function shareInvitation({ text, lang, onCopied }) {
    const url = shareUrl(lang);
    if (navigator.share) {
        try { await navigator.share({ title: document.title, text, url }); return; }
        catch (e) { if (e && e.name === "AbortError") return; }
    }
    try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        onCopied && onCopied();
    } catch (e) {
        window.open(`https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}`, "_blank", "noopener");
    }
}