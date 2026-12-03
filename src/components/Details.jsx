import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import AddToCalendar from "./AddToCalendar.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { EVENTS } from "../data/weddingData.js";

export default function Details() {
  const { t, tr } = useLang();
  return (
    <section id="events" className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#6b0f1a,#3a0a12)" }}>
      <div className="max-w-3xl mx-auto text-center text-[#fbf6ea]">
        <Reveal sfx="templeBell">
          <p className="cinzel text-[#f0d78c] tracking-widest text-sm">{t("events")}</p>
          <div className="divider my-5 text-xl text-[#f0d78c]">✦</div>
        </Reveal>

        <ol className="timeline text-left">
          {EVENTS.map((ev, i) => (
            <li key={ev.id} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <Reveal delay={i * 150}>
                <Tilt className="rounded-xl p-6 border border-[#c9a24a] bg-[#3a0a12]/40 sheen relative">
                  <div className="cinzel text-[#f0d78c] text-sm tracking-widest">{tr(ev.tag)}</div>
                  <p className="text-xl font-semibold mt-2">{tr(ev.date)}</p>
                  {ev.panchang && <p className="mt-2 text-[#f3e3bf]">{tr(ev.panchang)}</p>}
                  <p className="mt-2">{tr(ev.time)}</p>
                  <p className="mt-1">{tr(ev.place)}</p>
                  <div className="mt-5"><AddToCalendar event={ev} /></div>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={200}>
          <p className="mt-12 leading-loose text-xl italic">{t("inviteText")}</p>
        </Reveal>
      </div>
    </section>
  );
}