// Membrane finding (2026-12-25, QuizUp): a per-category rank/title system layered
// on top of raw accuracy% turns a flat number into a concrete progression goal —
// "Novice" to "Grandmaster" reads as a journey, "47 answered" doesn't. Thresholds
// are depth-of-practice in a category (answered count), independent of accuracy,
// so a beginner grinding a hard category still sees real progress.
export type TriviaRank = { title: string; color: string };

const RANK_TIERS: { minAnswered: number; title: string; color: string }[] = [
  { minAnswered: 100, title: "Grandmaster", color: "#f472b6" },
  { minAnswered: 50, title: "Master", color: "#ec4899" },
  { minAnswered: 25, title: "Expert", color: "#a78bfa" },
  { minAnswered: 10, title: "Adept", color: "#60a5fa" },
  { minAnswered: 1, title: "Novice", color: "#94a3b8" },
];

export function rankForAnswered(answered: number): TriviaRank | null {
  for (const tier of RANK_TIERS) {
    if (answered >= tier.minAnswered) return { title: tier.title, color: tier.color };
  }
  return null;
}

// Answered count still needed to reach the NEXT tier up — null once at the top.
export function nextRankThreshold(answered: number): number | null {
  const next = [...RANK_TIERS].reverse().find((tier) => answered < tier.minAnswered);
  return next ? next.minAnswered : null;
}
