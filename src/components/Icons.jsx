// Small line icons (inherit text colour)
const base = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const PhoneIcon = (p) => (
    <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
);
export const ChatIcon = (p) => (
    <svg {...base} {...p}><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z" /><path d="M8.5 10.5h7M8.5 13.5h4.5" /></svg>
);
export const ShareIcon = (p) => (
    <svg {...base} {...p}><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></svg>
);
export const PinIcon = (p) => (
    <svg {...base} {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const PlayIcon = (p) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="m10 8.5 5.5 3.5-5.5 3.5Z" fill="currentColor" /></svg>
);
export const SoundOnIcon = (p) => (
    <svg {...base} width="18" height="18" {...p}><path d="M4 9h3l5-4v14l-5-4H4Z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></svg>
);
export const SoundOffIcon = (p) => (
    <svg {...base} width="18" height="18" {...p}><path d="M4 9h3l5-4v14l-5-4H4Z" /><path d="m16 9 5 6M21 9l-5 6" /></svg>
);