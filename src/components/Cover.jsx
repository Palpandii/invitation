import Tilt from "./Tilt.jsx";
import { Particles, Petals, Sparks } from "./Effects.jsx";

export default function Cover({ stage, onOpen }) {
  return (
    <div
      className={"cover fixed inset-0 z-40 flex items-center justify-center p-6 overflow-hidden " + (stage === 2 ? "hide" : "")}
      style={{ background: "radial-gradient(circle at 50% 30%, #9a1f30, #3a0a12 75%)" }}
    >
      <Particles />
      <Petals />
      <div className="ring spin-slow" style={{ width: 520, height: 520, top: "50%", left: "50%", marginLeft: -260, marginTop: -260 }} />
      <div className="ring spin-rev" style={{ width: 380, height: 380, top: "50%", left: "50%", marginLeft: -190, marginTop: -190 }} />
      <div className="persp w-full max-w-sm relative z-10">
        <div className={"card3d " + (stage >= 1 ? "opened" : "")}>
          <Tilt
            className="rounded-2xl p-8 text-center shadow-2xl sheen relative float3d"
            style={{
              background: "linear-gradient(160deg,#fffaf0,#f3e3bf)",
              border: "3px solid var(--gold)",
              boxShadow: "0 30px 60px rgba(0,0,0,.45), inset 0 0 0 6px #fbf6ea, inset 0 0 0 7px var(--gold)",
            }}
          >
            <p className="text-[#6b0f1a] text-base italic">With the blessings of Lord Murugan</p>
            <h1 className="shimmer cinzel text-3xl font-bold my-4">Wedding Invitation</h1>
            <p className="cinzel text-[#6b0f1a] text-lg">M. Ponraj (Ajith) ♥ M. Pandeeswari (Pappu)</p>
            <div className="divider my-4 text-xl">✦</div>
            <p className="cinzel text-2xl text-[#6b0f1a]">10 · 12 · 2026</p>
            <p className="text-base mt-1">Thursday</p>
            <button
              onClick={onOpen}
              disabled={stage >= 1}
              className="btn-cta mt-7 px-7 py-3 rounded-full text-[#fbf6ea] cinzel tracking-wider"
              style={{ background: "linear-gradient(90deg,#8a6420,#c9a24a,#8a6420)" }}
            >
              Open Invitation
            </button>
          </Tilt>
        </div>
        <p className="text-center text-[#f3e3bf] text-sm mt-6 opacity-80">Welcome — we are delighted to have you</p>
      </div>
      {stage >= 1 && <Sparks id="burst" />}
    </div>
  );
}
