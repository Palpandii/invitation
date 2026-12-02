import { useState } from "react";

export function Particles({ count = 18 }) {
  const [items] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      left: (i * 37) % 100, delay: (i * 1.3) % 9, dur: 10 + ((i * 7) % 8), size: 3 + (i % 4),
    }))
  );
  return items.map((p, i) => (
    <span key={i} className="particle"
      style={{ left: p.left + "%", animationDelay: p.delay + "s", animationDuration: p.dur + "s", width: p.size, height: p.size }} />
  ));
}

export function Petals() {
  const [items] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({ left: (i * 29) % 100, delay: (i * 1.7) % 12, dur: 11 + (i % 6) }))
  );
  return items.map((p, i) => (
    <span key={i} className="petal" style={{ left: p.left + "%", animationDelay: p.delay + "s", animationDuration: p.dur + "s" }} />
  ));
}

export function Sparks({ id }) {
  const [items] = useState(() =>
    Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      const r = 120 + Math.random() * 220;
      return { x: Math.cos(a) * r + "px", y: Math.sin(a) * r + "px", d: Math.random() * 0.2 };
    })
  );
  return items.map((s, i) => (
    <span key={id + "-" + i} className="spark" style={{ "--x": s.x, "--y": s.y, animationDelay: s.d + "s" }} />
  ));
}
