import { useEffect, useRef } from "react";
import Sound from "../utils/sound.js";

export default function Reveal({ children, className = "", delay = 0, sfx = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          if (sfx) (typeof sfx === "string" && Sound[sfx] ? Sound[sfx] : Sound.sparkle)();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sfx]);
  return (
    <div ref={ref} className={"reveal " + className} style={{ transitionDelay: delay + "ms" }}>
      {children}
    </div>
  );
}
