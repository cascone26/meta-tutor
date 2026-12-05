// Minimal line-icon set for the Devotions subject — same one-stroke-style convention
// as Guitar's icon set, kept in its own lane rather than imported cross-subject.
type IconProps = { size?: number; className?: string };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none" as const, stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const BackIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M15 18l-6-6 6-6" /></svg>
);
export const HomeIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v9h12v-9" /><path d="M10 19v-5h4v5" /></svg>
);
export const PrayingHandsIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M12 3v7M12 10c-1 3-3 5-5 6.5M12 10c1 3 3 5 5 6.5" /><path d="M7 16.5c0 1.8 2.2 3.5 5 4.5 2.8-1 5-2.7 5-4.5" /></svg>
);
export const CalendarIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><rect x="4" y="5" width="16" height="15" rx="1.5" /><path d="M4 9.5h16M8 3v4M16 3v4" /></svg>
);
export const MenuIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const CloseIcon = ({ size = 20, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const SunIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="4.2" /><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
);
export const MoonIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className} fill="currentColor" stroke="none"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 1 0 10.5 10.5z" /></svg>
);
export const StarFilledIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className} fill="currentColor" stroke="none"><path d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.1 5.9 20.7l1.5-6.7-5.1-4.6 6.8-.7z" /></svg>
);
export const StarOutlineIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.1 5.9 20.7l1.5-6.7-5.1-4.6 6.8-.7z" /></svg>
);
export const ScrollIcon = ({ size = 18, className }: IconProps) => (
  <svg {...base(size)} className={className}><path d="M6 4h11a2.5 2.5 0 0 1 2.5 2.5V18a2 2 0 0 1-2 2H8" /><path d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2" /><path d="M8 9h7M8 13h7" /></svg>
);
