import { useEffect } from "react";
import Sound from "../utils/sound.js";

// Tap / click anywhere on the page -> a burst of flowers + a soft bell sound.
const FLOWERS = ["🌸", "🌺", "🌼", "🏵️", "💮", "🌷", "😍", "❤️"];
const COUNT = 12;

function burst(x, y) {
  const layer = document.createElement("div");
  layer.className = "flower-layer";
  layer.style.left = x + "px";
  layer.style.top = y + "px";

  // soft golden ring at the tap point
  const ring = document.createElement("span");
  ring.className = "tap-ring";
  layer.appendChild(ring);

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement("span");
    const isPetal = i % 3 === 2; // mix of emoji flowers and jasmine-style petals
    el.className = isPetal ? "flower petal-bit" : "flower";
    if (!isPetal) el.textContent = FLOWERS[Math.floor(Math.random() * FLOWERS.length)];

    const angle = (i / COUNT) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 60 + Math.random() * 90;
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist - 30 + "px");
    el.style.setProperty("--fall", 90 + Math.random() * 80 + "px");
    el.style.setProperty("--rot", (Math.random() * 720 - 360).toFixed(0) + "deg");
    el.style.setProperty("--size", 16 + Math.random() * 14 + "px");
    el.style.animationDuration = 1.3 + Math.random() * 0.6 + "s";
    layer.appendChild(el);
  }

  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2200);
}

export default function FlowerTap() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return; // left click / touch only
      if (e.target.closest(".sound-btn")) return;
      Sound.unlock();
      if (!reduce) burst(e.clientX, e.clientY);
      // buttons and links already play their own click sound
      if (!e.target.closest("button, a")) Sound.tap();
    };

    const onOver = (e) => {
      if (e.pointerType !== "mouse") return;
      const btn = e.target.closest(".btn-cta");
      if (btn && !btn.contains(e.relatedTarget)) Sound.hover();
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return null;
}
