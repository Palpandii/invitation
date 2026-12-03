import { useState } from "react";

const COLORS = ["#f0d78c", "#c9a24a", "#fff6d0", "#e88aa3", "#9a1f30"];

// One-time gold confetti shower (used when the Muhurtham arrives)
export default function Confetti({ count = 70 }) {
    const [pieces] = useState(() =>
        Array.from({ length: count }, (_, i) => ({
            left: Math.random() * 100,
            delay: Math.random() * 1.8,
            dur: 3.2 + Math.random() * 2.4,
            rot: Math.random() * 720 - 360,
            drift: Math.random() * 120 - 60,
            w: 6 + Math.random() * 6,
            color: COLORS[i % COLORS.length],
            round: i % 4 === 0,
        }))
    );
    return (
        <div className="confetti" aria-hidden="true">
            {pieces.map((p, i) => (
                <span
                    key={i}
                    style={{
                        left: p.left + "%",
                        width: p.w,
                        height: p.round ? p.w : p.w * 1.6,
                        borderRadius: p.round ? "50%" : 2,
                        background: p.color,
                        animationDelay: p.delay + "s",
                        animationDuration: p.dur + "s",
                        "--rot": p.rot + "deg",
                        "--drift": p.drift + "px",
                    }}
                />
            ))}
        </div>
    );
}