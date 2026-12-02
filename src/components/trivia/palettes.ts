// Visual palettes for the trivia packs. Each pack (General, Harry Potter) shares the
// same quiz/daily-challenge engine (QuizRunner, DailyChallenge) but swaps this object
// to get its own look — same pattern Veritas uses (one engine, a scoped theme class).
export interface TriviaPalette {
  pageBg: string;
  heading: string;
  mutedText: string;
  cardBg: string;
  cardBorder: string;
  chipActiveBg: string;
  chipInactiveBorder: string;
  primaryBtn: string;
  secondaryBtn: string;
  progressTrack: string;
  progressFill: string;
  optionBg: string;
  optionBorder: string;
  optionCorrectBg: string;
  optionCorrectBorder: string;
  optionWrongBg: string;
  optionWrongBorder: string;
  font?: string;
}

export const generalPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,rgba(236,72,153,0.16),transparent_60%),linear-gradient(180deg,#140a1f_0%,#0e0816_100%)] text-fuchsia-50",
  heading: "text-fuchsia-300",
  mutedText: "text-fuchsia-200/60",
  cardBg: "bg-white/[0.04] backdrop-blur-xl",
  cardBorder: "border border-fuchsia-500/20",
  chipActiveBg: "bg-fuchsia-400 text-[#140a1f]",
  chipInactiveBorder: "border border-fuchsia-400/40 text-fuchsia-100",
  primaryBtn: "bg-fuchsia-400 text-[#140a1f] hover:bg-fuchsia-300",
  secondaryBtn: "bg-white/[0.06] text-fuchsia-50 border border-fuchsia-400/30 hover:bg-white/[0.1]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-fuchsia-500 to-pink-400",
  optionBg: "bg-white/[0.04]",
  optionBorder: "border border-white/10",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-rose-950/50",
  optionWrongBorder: "border-rose-400",
};

export const hpPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(212,175,55,0.14),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_100%,rgba(116,0,1,0.18),transparent_60%),linear-gradient(180deg,#0c0a06_0%,#090710_100%)] text-amber-50",
  heading: "text-amber-300",
  mutedText: "text-amber-100/55",
  cardBg: "bg-white/[0.035] backdrop-blur-xl",
  cardBorder: "border border-amber-400/25",
  chipActiveBg: "bg-amber-400 text-[#1a0f05]",
  chipInactiveBorder: "border border-amber-400/35 text-amber-100",
  primaryBtn: "bg-amber-400 text-[#1a0f05] hover:bg-amber-300",
  secondaryBtn: "bg-white/[0.05] text-amber-50 border border-amber-400/30 hover:bg-white/[0.09]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-amber-500 to-yellow-300",
  optionBg: "bg-white/[0.035]",
  optionBorder: "border border-amber-200/15",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-red-950/50",
  optionWrongBorder: "border-red-500",
  font: "font-[family-name:var(--font-hp)]",
};

// 1920s New York art-deco: teal + brass, matching Newt's case and the MACUSA era.
export const fantasticBeastsPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(13,148,136,0.16),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_100%,rgba(180,120,30,0.14),transparent_60%),linear-gradient(180deg,#071412_0%,#060a10_100%)] text-teal-50",
  heading: "text-teal-300",
  mutedText: "text-teal-100/55",
  cardBg: "bg-white/[0.035] backdrop-blur-xl",
  cardBorder: "border border-teal-400/25",
  chipActiveBg: "bg-teal-400 text-[#06201c]",
  chipInactiveBorder: "border border-amber-600/35 text-amber-100",
  primaryBtn: "bg-teal-400 text-[#06201c] hover:bg-teal-300",
  secondaryBtn: "bg-white/[0.05] text-teal-50 border border-amber-500/30 hover:bg-white/[0.09]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-teal-500 to-amber-400",
  optionBg: "bg-white/[0.035]",
  optionBorder: "border border-teal-200/15",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-red-950/50",
  optionWrongBorder: "border-red-500",
  font: "font-[family-name:var(--font-hp)]",
};

// Stage-play / time-turner: indigo + silver, theatrical and a little uncanny.
export const cursedChildPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_100%,rgba(148,163,184,0.1),transparent_60%),linear-gradient(180deg,#0a0a16_0%,#070712_100%)] text-indigo-50",
  heading: "text-indigo-300",
  mutedText: "text-indigo-100/55",
  cardBg: "bg-white/[0.035] backdrop-blur-xl",
  cardBorder: "border border-indigo-400/25",
  chipActiveBg: "bg-indigo-400 text-[#0e0b20]",
  chipInactiveBorder: "border border-indigo-400/35 text-indigo-100",
  primaryBtn: "bg-indigo-400 text-[#0e0b20] hover:bg-indigo-300",
  secondaryBtn: "bg-white/[0.05] text-indigo-50 border border-indigo-400/30 hover:bg-white/[0.09]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-indigo-500 to-slate-300",
  optionBg: "bg-white/[0.035]",
  optionBorder: "border border-indigo-200/15",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-red-950/50",
  optionWrongBorder: "border-red-500",
  font: "font-[family-name:var(--font-hp)]",
};

// Clapperboard slate + film-reel red — the production/cast/box-office pack, documentary feel.
export const hpBehindScenesPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(100,116,139,0.18),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_100%,rgba(190,18,60,0.14),transparent_60%),linear-gradient(180deg,#0c0d10_0%,#08090b_100%)] text-slate-50",
  heading: "text-slate-200",
  mutedText: "text-slate-300/55",
  cardBg: "bg-white/[0.035] backdrop-blur-xl",
  cardBorder: "border border-slate-400/25",
  chipActiveBg: "bg-rose-500 text-white",
  chipInactiveBorder: "border border-slate-400/35 text-slate-100",
  primaryBtn: "bg-rose-600 text-white hover:bg-rose-500",
  secondaryBtn: "bg-white/[0.05] text-slate-50 border border-slate-400/30 hover:bg-white/[0.09]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-slate-400 to-rose-500",
  optionBg: "bg-white/[0.035]",
  optionBorder: "border border-slate-200/15",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-red-950/50",
  optionWrongBorder: "border-red-500",
};

// Parchment + ink, forest green and gold — the literary/biography pack.
export const jkRowlingPalette: TriviaPalette = {
  pageBg: "bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(21,128,61,0.16),transparent_60%),radial-gradient(ellipse_70%_50%_at_90%_100%,rgba(212,175,55,0.1),transparent_60%),linear-gradient(180deg,#07120b_0%,#060b08_100%)] text-emerald-50",
  heading: "text-emerald-300",
  mutedText: "text-emerald-100/55",
  cardBg: "bg-white/[0.035] backdrop-blur-xl",
  cardBorder: "border border-emerald-400/25",
  chipActiveBg: "bg-emerald-400 text-[#06150d]",
  chipInactiveBorder: "border border-amber-400/30 text-amber-100",
  primaryBtn: "bg-emerald-500 text-[#06150d] hover:bg-emerald-400",
  secondaryBtn: "bg-white/[0.05] text-emerald-50 border border-emerald-400/30 hover:bg-white/[0.09]",
  progressTrack: "bg-white/[0.06]",
  progressFill: "bg-gradient-to-r from-emerald-500 to-amber-300",
  optionBg: "bg-white/[0.035]",
  optionBorder: "border border-emerald-200/15",
  optionCorrectBg: "bg-emerald-900/40",
  optionCorrectBorder: "border-emerald-400",
  optionWrongBg: "bg-red-950/50",
  optionWrongBorder: "border-red-500",
};
