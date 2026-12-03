import { useCallback, useEffect, useState } from "react";
import Cover from "./components/Cover.jsx";
import Hero from "./components/Hero.jsx";
import Couple from "./components/Couple.jsx";
import Details from "./components/Details.jsx";
import Family from "./components/Family.jsx";
import Venue from "./components/Venue.jsx";
import BusRoute from "./components/BusRoute.jsx";
import Gallery from "./components/Gallery.jsx";
import Poster from "./components/Poster.jsx";
import LiveStream from "./components/LiveStream.jsx";
import Rsvp from "./components/Rsvp.jsx";
import Footer from "./components/Footer.jsx";
import FlowerTap from "./components/FlowerTap.jsx";
import LangToggle from "./components/LangToggle.jsx";
import LinkMaker from "./components/LinkMaker.jsx";
import { ShareIcon, SoundOffIcon, SoundOnIcon } from "./components/Icons.jsx";
import Sound from "./utils/sound.js";
import { shareInvitation } from "./utils/share.js";
import { useGuest } from "./hooks/useGuest.js";
import { useCountdown } from "./hooks/useCountdown.js";
import { useLang } from "./i18n/LangContext.jsx";
import { COUPLE, TARGET } from "./data/weddingData.js";

// "Today" celebration lasts until midnight IST after the Muhurtham, then switches to "Married"
const CELEBRATE_UNTIL = new Date("2026-12-11T00:00:00+05:30").getTime();
const isLinkMaker = new URLSearchParams(window.location.search).has("make");

function Invitation() {
  const { t, tr, lang } = useLang();
  const guest = useGuest();
  const time = useCountdown(TARGET, CELEBRATE_UNTIL);

  const [stage, setStage] = useState(0); // 0 = cover, 1 = opening, 2 = done
  const [muted, setMuted] = useState(Sound.isMuted());
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState("");

  // Page title follows language + guest
  useEffect(() => {
    const names = `${tr(COUPLE.groomShort)} & ${tr(COUPLE.brideShort)}`;
    document.title = `${guest ? guest + " · " : ""}${t("weddingInvitation")} · ${names} · 10.12.2026`;
  }, [lang, guest, t, tr]);

  // Lock scroll while the cover is shown
  useEffect(() => {
    document.body.style.overflow = stage === 2 ? "" : "hidden";
  }, [stage]);

  // Scroll progress + parallax variable
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--sy", y);
        setProgress(max > 0 ? (y / max) * 100 : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const open = () => {
    Sound.unlock();
    Sound.open();
    setStage(1);
    setTimeout(() => setStage(2), 1300);
  };

  const share = useCallback(() => {
    Sound.click();
    shareInvitation({ text: t("shareText"), lang, onCopied: () => setToast(t("copied")) });
  }, [t, lang]);

  return (
    <>
      <FlowerTap />
      <LangToggle />
      {stage < 2 && <Cover stage={stage} onOpen={open} guest={guest} />}
      <div className="progress" style={{ width: progress + "%" }} />

      {stage === 2 && (
        <div className="dock" role="toolbar">
          <button className="dock-btn" onClick={() => setMuted(Sound.toggle())} aria-label={muted ? t("muteOn") : t("muteOff")}>
            {muted ? <SoundOffIcon /> : <SoundOnIcon />}
          </button>
          <button className="dock-btn" onClick={share} aria-label={t("share")}>
            <ShareIcon width="18" height="18" />
          </button>
        </div>
      )}

      <main>
        <Hero guest={guest} time={time} opened={stage === 2} />
        <Poster />
        <Couple />
        <Gallery />
        <Details />
        <LiveStream phase={time.phase} />
        <Family />
        <Venue />
        <BusRoute />
        <Rsvp guest={guest} phase={time.phase} />
      </main>
      <Footer onShare={share} />

      <div className={"toast " + (toast ? "show" : "")} role="status" aria-live="polite">{toast}</div>
    </>
  );
}

export default function App() {
  return isLinkMaker ? <LinkMaker /> : <Invitation />;
}