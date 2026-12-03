// Calendar helpers. The .ics files themselves are generated at build time
// by scripts/make-ics.mjs into public/calendar/<event-id>.ics

const toUtcStamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export const googleCalendarUrl = (ev, details = "") => {
    const p = new URLSearchParams({
        action: "TEMPLATE",
        text: ev.title,
        dates: toUtcStamp(ev.start) + "/" + toUtcStamp(ev.end),
        details,
        location: ev.location,
        ctz: "Asia/Kolkata",
    });
    return "https://calendar.google.com/calendar/render?" + p.toString();
};

export const icsUrl = (ev) => `/calendar/${ev.id}.ics`;

export { toUtcStamp };