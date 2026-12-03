import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Photo from "./Photo.jsx";
import { useLang } from "../i18n/LangContext.jsx";
import { COUPLE, FAMILY, PHOTOS } from "../data/weddingData.js";

function Person({ photo, alt, role, name, parentsLine, delay = 0, style }) {
  return (
    <Reveal delay={delay}>
      <Tilt className="float3d rounded-2xl p-8 bg-[#fffaf0] shadow-xl border border-[#c9a24a] sheen relative h-full" style={style}>
        <div className="portrait mx-auto mb-5">
          <Photo src={photo} alt={alt} label={role} className="w-full h-full rounded-full" />
        </div>
        <div className="cinzel text-[#c9a24a] text-sm tracking-widest">{role}</div>
        <h3 className="text-3xl font-bold text-[#6b0f1a] mt-3">{name}</h3>
        <p className="text-base mt-3">{parentsLine}</p>
      </Tilt>
    </Reveal>
  );
}

export default function Couple() {
  const { t, tr } = useLang();
  return (
    <section className="relative py-24 px-6 text-center overflow-hidden" style={{ background: "linear-gradient(180deg,#fbf6ea,#f3e3bf)" }}>
      <div className="parallax absolute top-10 -right-20 pointer-events-none">
        <div className="orbit spin-rev" style={{ position: "relative", width: 300, height: 300 }} />
      </div>
      <Reveal sfx>
        <p className="cinzel text-[#6b0f1a] tracking-widest text-sm">{t("coupleHeading")}</p>
        <div className="divider my-5 text-xl">❀</div>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-10 max-w-3xl mx-auto">
        <Person
          delay={100}
          photo={PHOTOS.groom}
          alt={COUPLE.groomFull.en}
          role={t("groom")}
          name={`${tr(COUPLE.groomFull)}, ${COUPLE.groomQualification}`}
          parentsLine={t("sonOf", { parents: tr(FAMILY.groomParents) })}
        />
        <Person
          delay={250}
          style={{ animationDelay: "-3s" }}
          photo={PHOTOS.bride}
          alt={COUPLE.brideFull.en}
          role={t("bride")}
          name={tr(COUPLE.brideFull)}
          parentsLine={t("daughterOf", { parents: tr(FAMILY.brideParents) })}
        />
      </div>
    </section>
  );
}