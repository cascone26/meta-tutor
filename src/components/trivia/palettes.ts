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
