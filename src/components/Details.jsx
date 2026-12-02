import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";

export default function Details() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg,#6b0f1a,#3a0a12)" }}>
      <div className="max-w-3xl mx-auto text-center text-[#fbf6ea]">
        <Reveal sfx="templeBell">
          <p className="cinzel text-[#f0d78c] tracking-widest text-sm">EVENTS</p>
          <div className="divider my-5 text-xl text-[#f0d78c]">✦</div>
        </Reveal>
        <div className="grid gap-6 text-left">
          <Reveal>
            <Tilt className="rounded-xl p-6 border border-[#c9a24a] bg-[#3a0a12]/40 sheen relative">
              <div className="cinzel text-[#f0d78c] text-sm tracking-widest">ENGAGEMENT</div>
              <p className="text-xl font-semibold mt-2">Wednesday, 9 December 2026</p>
              <p className="mt-2">Between 7:38 PM and 9:38 PM</p>
              <p className="mt-1">T.M.S. Mandapam, Near Thevar Statue, Mettamalai</p>
            </Tilt>
          </Reveal>
          <Reveal delay={150}>
            <Tilt className="rounded-xl p-6 border border-[#c9a24a] bg-[#3a0a12]/40 sheen relative">
              <div className="cinzel text-[#f0d78c] text-sm tracking-widest">WEDDING MUHURTHAM</div>
              <p className="text-xl font-semibold mt-2">Thursday, 10 December 2026</p>
              <p className="mt-2">Karthigai 24 · Dwitiya Tithi · Moolam Nakshatram · Siddha Yogam</p>
              <p className="mt-1">Between 7:30 AM and 8:50 AM · Dhanus Lagnam</p>
              <p className="mt-1">Arulmigu Sri Subramaniya Swamy Temple, Sattur</p>
            </Tilt>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <p className="mt-12 leading-loose text-xl italic">
            With the blessings of our elders, the marriage has been arranged and will be solemnised at
            Arulmigu Sri Subramaniya Swamy Temple, Sattur. We cordially invite you, along with your family
            and friends, to grace the occasion and bless the couple.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
