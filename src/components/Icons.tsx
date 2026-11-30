const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const Check = () => <svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const Scan = () => <svg {...base}><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16" /></svg>;
export const Bars = () => <svg {...base}><path d="M5 20V11M12 20V4M19 20v-6" /></svg>;
export const People = () => <svg {...base}><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5M16 5.2a3.2 3.2 0 010 5.6M18 14.4c1.7.6 2.7 2.1 3 4.6" /></svg>;
export const Pill = () => <svg {...base}><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)" /><path d="M9.5 8.2l6 7.6" /></svg>;
export const Alert = () => <svg {...base}><path d="M12 4l9 16H3L12 4zM12 10v4M12 17.2v.1" /></svg>;
