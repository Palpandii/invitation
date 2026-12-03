// ─────────────────────────────────────────────────────────────
//  Edit ALL wedding details here. Text that has { en, ta } is
//  shown in English or Tamil depending on the language toggle.
// ─────────────────────────────────────────────────────────────

export const COUPLE = {
  groomShort: { en: "Ajith", ta: "அஜித்" },
  brideShort: { en: "Paappu", ta: "பாப்பு" },
  groomFull: { en: "M. Ponraj (Ajith)", ta: "மு. பொன்ராஜ் (அஜித்)" },
  brideFull: { en: "M. Pandeeswari (Paappu)", ta: "மு. பாண்டீஸ்வரி (பாப்பு)" },
  groomQualification: "ITI",
  dateShort: "10 · 12 · 2026",
  weekday: { en: "Thursday", ta: "வியாழக்கிழமை" },
};

export const FAMILY = {
  groomParents: { en: "Mr. K. Marisamy & Mrs. M. Sundari", ta: "திரு. க. மாரிசாமி – திருமதி ம. சுந்தரி" },
  brideParents: { en: "Mr. N. Murugan & Mrs. M. Muneeswari", ta: "திரு. ந. முருகன் – திருமதி மு. முனீஸ்வரி" },
  brideBrothers: {
    en: "M. Arun, Trader & Investor · M. Bala, Founder & CEO, LENOTech",
    ta: "மு. அருண், வர்த்தகர் & முதலீட்டாளர் · மு. பாலா, நிறுவனர் & CEO, LENOTech",
  },
};

// Phone numbers — used for Call, WhatsApp and RSVP.
// `wa` = number with country code, digits only.
export const CONTACTS = {
  bride: { label: { en: "Bride's family", ta: "மணமகள் வீட்டார்" }, display: "89250 47995", tel: "+918925047995", wa: "918925047995" },
  groom: { label: { en: "Groom's family", ta: "மணமகன் வீட்டார்" }, display: "97860 74301", tel: "+919786074301", wa: "919786074301" },
};

// Events — times are IST. Used for the event cards, countdown and "Add to Calendar".
export const EVENTS = [
  {
    id: "engagement",
    tag: { en: "ENGAGEMENT", ta: "நிச்சயதார்த்தம்" },
    title: "Engagement · Ajith & Paappu",
    start: "2026-12-09T19:38:00+05:30",
    end: "2026-12-09T21:38:00+05:30",
    date: { en: "Wednesday, 9 December 2026", ta: "2026 டிசம்பர் 9, புதன்கிழமை" },
    time: { en: "Between 7:38 PM and 9:38 PM", ta: "இரவு 7:38 மணி முதல் 9:38 மணி வரை" },
    place: { en: "T.M.S. Mandapam, Near Thevar Statue, Mettamalai", ta: "டி.எம்.எஸ். மண்டபம், தேவர் சிலை அருகில், மேட்டமலை" },
    location: "T.M.S. Mandapam, Near Thevar Statue, Mettamalai, Tamil Nadu",
  },
  {
    id: "wedding",
    tag: { en: "WEDDING MUHURTHAM", ta: "திருமண முகூர்த்தம்" },
    title: "Wedding · Ajith & Paappu",
    start: "2026-12-10T07:30:00+05:30",
    end: "2026-12-10T08:50:00+05:30",
    date: { en: "Thursday, 10 December 2026", ta: "2026 டிசம்பர் 10, வியாழக்கிழமை" },
    panchang: {
      en: "Karthigai 24 · Dwitiya Tithi · Moolam Nakshatram · Siddha Yogam",
      ta: "கார்த்திகை 24 · துவிதியை திதி · மூலம் நட்சத்திரம் · சித்த யோகம்",
    },
    time: { en: "Between 7:30 AM and 8:50 AM · Dhanus Lagnam", ta: "காலை 7:30 மணி முதல் 8:50 மணி வரை · தனுசு லக்னம்" },
    place: { en: "Arulmigu Sri Subramaniya Swamy Temple, Sattur", ta: "அருள்மிகு ஸ்ரீ சுப்பிரமணிய சுவாமி திருக்கோயில், சாத்தூர்" },
    location: "Arulmigu Sri Subramaniya Swamy Temple, Sattur, Tamil Nadu",
  },
];

// Countdown runs to the Muhurtham
export const MUHURTHAM = EVENTS.find((e) => e.id === "wedding");
export const TARGET = new Date(MUHURTHAM.start);

export const VENUES = [
  {
    tag: { en: "WEDDING", ta: "திருமணம்" },
    name: { en: "Arulmigu Sri Subramaniya Swamy Temple", ta: "அருள்மிகு ஸ்ரீ சுப்பிரமணிய சுவாமி திருக்கோயில்" },
    where: { en: "Sattur", ta: "சாத்தூர்" },
    q: "Sri Subramaniya Swamy Temple Sattur",
  },
  {
    tag: { en: "ENGAGEMENT", ta: "நிச்சயதார்த்தம்" },
    name: { en: "T.M.S. Mandapam", ta: "டி.எம்.எஸ். மண்டபம்" },
    where: { en: "Near Thevar Statue, Mettamalai", ta: "தேவர் சிலை அருகில், மேட்டமலை" },
    q: "TMS Mandapam Mettamalai Thevar Silai",
  },
];

const PLACE = {
  sattur: { en: "Sattur", ta: "சாத்தூர்" },
  sivakasi: { en: "Sivakasi", ta: "சிவகாசி" },
  mettamalai: { en: "Mettamalai", ta: "மேட்டமலை" },
};

// How to reach Mettamalai by bus
export const BUS_ROUTES = [
  { id: "sattur", from: PLACE.sattur, to: PLACE.sivakasi, stop: PLACE.mettamalai },
  { id: "sivakasi", from: PLACE.sivakasi, to: PLACE.sattur, stop: PLACE.mettamalai },
];

// Live stream — paste the YouTube / Facebook live link here.
// Leave it "" to hide the Live section completely.
export const LIVE_STREAM_URL = "";

// Photos — put your image files in public/images/ with these exact names.
// Any photo that is missing shows an elegant placeholder instead.
export const PHOTOS = {
  poster: "/images/invitation-poster.jpg",
  groom: "/images/groom.jpg",
  bride: "/images/bride.jpg",
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],
};