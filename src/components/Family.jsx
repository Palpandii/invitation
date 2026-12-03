import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Sound from "../utils/sound.js";
import { PhoneIcon, ChatIcon } from "./Icons.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { CONTACTS, FAMILY } from "../data/weddingData.js";

export function ContactButtons({ contact, dark = false }) {
  const { t } = useLang();
  const cls = "chip " + (dark ? "chip-dark" : "chip-light");
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <a className={cls} href={"tel:" + contact.tel} onClick={() => Sound.click()} aria-label={`${t("call")} ${contact.display}`}>
        <PhoneIcon /> {t("call")}
      </a>
      <a className={cls} href={"https://wa.me/" + contact.wa} target="_blank" rel="noopener noreferrer" onClick={() => Sound.click()}>
        <ChatIcon /> {t("whatsapp")}
      </a>
    </div>
  );
}

export default function Family() {
  const { t, tr } = useLang();
  const split = (v) => tr(v).split(/\s[&–]\s/);

  const cards = [
    {
      top: t("complimentsFrom"),
      lines: split(FAMILY.brideParents),
      sub: [t("brideBrothers"), ...tr(FAMILY.brideBrothers).split(" · ")],
      contact: CONTACTS.bride,
    },
    {
      top: t("regardsFrom"),
      lines: split(FAMILY.groomParents),
      sub: [],
      contact: CONTACTS.groom,
    },
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#fbf6ea" }}>
      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <Reveal key={i} delay={i * 150}>
            <Tilt className="rounded-2xl p-8 text-center bg-[#fffaf0] border-2 border-[#c9a24a] shadow-lg h-full sheen relative flex flex-col">
              <p className="cinzel text-[#6b0f1a] tracking-widest text-xs">{c.top}</p>
              {c.lines.map((l) => (
                <p key={l} className="text-2xl font-bold mt-2 text-[#6b0f1a]">{l}</p>
              ))}
              {c.sub.map((s, j) => (
                <p key={j} className={j === 0 ? "text-base mt-4 font-semibold" : "mt-1 text-base"}>{s}</p>
              ))}
              <p className="mt-4 text-base">{t("mettamalai")} · <span className="tabular-nums">{c.contact.display}</span></p>
              <div className="mt-auto pt-5"><ContactButtons contact={c.contact} /></div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}