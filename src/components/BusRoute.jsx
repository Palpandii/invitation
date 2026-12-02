import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { BUS_ROUTES } from "../data/weddingData.js";

function Route({ from, to, stop }) {
  return (
    <Tilt className="rounded-2xl p-6 bg-[#fffaf0] shadow-xl border border-[#c9a24a] sheen relative h-full">
      <div className="cinzel text-[#c9a24a] text-xs tracking-widest">FROM {from.toUpperCase()}</div>
      <p className="text-lg mt-2">
        Board any bus from <b className="text-[#6b0f1a]">{from}</b> to <b className="text-[#6b0f1a]">{to}</b> and
        get down at the <b className="text-[#6b0f1a]">{stop}</b> bus stop.
      </p>

      <div className="route mt-6" aria-hidden="true">
        <div className="route-line" />
        <span className="bus">🚌</span>
        <div className="route-stops">
          <div className="stop"><span className="dot" /><span className="cinzel">{from}</span></div>
          <div className="stop stop-main"><span className="dot dot-main" /><span className="cinzel">{stop}</span><small>Get down here</small></div>
          <div className="stop"><span className="dot" /><span className="cinzel">{to}</span></div>
        </div>
      </div>
    </Tilt>
  );
}

export default function BusRoute() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#fbf6ea" }}>
      <div className="max-w-3xl mx-auto">
        <Reveal sfx>
          <h2 className="shimmer cinzel text-center text-2xl font-bold">HOW TO REACH BY BUS</h2>
          <p className="text-center mt-3 text-lg italic">Mettamalai is on the Sattur – Sivakasi route</p>
          <div className="divider my-5 text-xl">✦</div>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {BUS_ROUTES.map((r, i) => (
            <Reveal key={r.from} delay={i * 150}>
              <Route {...r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
