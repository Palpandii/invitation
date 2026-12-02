import { useEffect, useState } from "react";
import Cover from "./components/Cover.jsx";
import Hero from "./components/Hero.jsx";
import Couple from "./components/Couple.jsx";
import Details from "./components/Details.jsx";
import Family from "./components/Family.jsx";
import Venue from "./components/Venue.jsx";
import BusRoute from "./components/BusRoute.jsx";
import Gallery from "./components/Gallery.jsx";
import Poster from "./components/Poster.jsx";
import Footer from "./components/Footer.jsx";
import FlowerTap from "./components/FlowerTap.jsx";
import Sound from "./utils/sound.js";

export default function App() {
  const [stage, setStage] = useState(0); // 0 = cover, 1 = opening, 2 = done
  const [muted, setMuted] = useState(Sound.isMuted());
  const [progress, setProgress] = useState(0);

  // Lock scroll while the cover is shown
  useEffect(() => {
    document.body.style.overflow = stage === 2 ? "" : "hidden";
  }, [stage]);

  // Scroll progress + parallax variable (no React re-render per scroll tick)
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--sy", y);
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const open = () => {
    Sound.unlock();
    Sound.open();
    setStage(1);
    setTimeout(() => setStage(2), 1300);
  };

  return (
    <>
      <FlowerTap />
      {stage < 2 && <Cover stage={stage} onOpen={open} />}
      <div className="progress" style={{ width: progress + "%" }} />
      <button
        className="sound-btn"
        onClick={() => setMuted(Sound.toggle())}
        aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
      >
        {muted ? "🔇" : "🔊"}
      </button>
      <main>
        <Hero />
        <Poster />
        <Couple />
        <Gallery />
        <Details />
        <Family />
        <Venue />
        <BusRoute />
      </main>
      <Footer />
    </>
  );
}
