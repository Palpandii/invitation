import { useEffect, useRef, useState } from "react";
import Sound from "../utils/sound.js";
import { useLang } from "../i18n/LangContext.jsx";
import { googleCalendarUrl, icsUrl } from "../utils/calendar.js";

// "Add to Calendar" button with a small menu: Google Calendar / Apple-Outlook (.ics)
export default function AddToCalendar({ event }) {
  const { t, tr } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); window.removeEventListener("keydown", esc); };
  }, [open]);

  const details = [tr(event.date), tr(event.time), tr(event.place)].join("\n");

  return (
    <div className="cal-wrap" ref={ref}>
      <button
        type="button"
        className="chip chip-dark"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => { Sound.click(); setOpen((o) => !o); }}
      >
        <CalIcon /> {t("addToCalendar")}
      </button>
      {open && (
        <div className="cal-menu" role="menu">
          <a role="menuitem" href={googleCalendarUrl(event, details)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {t("googleCal")}
          </a>
          <a role="menuitem" href={icsUrl(event)} download={`${event.id}.ics`} onClick={() => setOpen(false)}>
            {t("appleCal")}
          </a>
        </div>
      )}
    </div>
  );
}

export function CalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}