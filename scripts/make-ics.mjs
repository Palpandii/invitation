// Generates public/calendar/<event-id>.ics from src/data/weddingData.js
// Runs automatically before `npm run dev` and `npm run build`.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { EVENTS } from "../src/data/weddingData.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "calendar");
mkdirSync(outDir, { recursive: true });

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

for (const ev of EVENTS) {
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//LENOTech//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:${ev.id}-ajith-pappu-2026@lenotech`,
        `DTSTAMP:${stamp(new Date().toISOString())}`,
        `DTSTART:${stamp(ev.start)}`,
        `DTEND:${stamp(ev.end)}`,
        `SUMMARY:${esc(ev.title)}`,
        `LOCATION:${esc(ev.location)}`,
        `DESCRIPTION:${esc((ev.date.en || "") + " · " + (ev.time.en || ""))}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT12H",
        "ACTION:DISPLAY",
        `DESCRIPTION:${esc(ev.title)}`,
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR",
    ];
    writeFileSync(join(outDir, `${ev.id}.ics`), lines.join("\r\n") + "\r\n");
}
console.log(`✓ Calendar files written for ${EVENTS.length} events`);