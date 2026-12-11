// Trivia's SubjectProgressAdapter. Trivia already has the richest backend of any
// not-yet-adopted subject (mt_trivia_progress, mt_trivia_srs_cards, mt_trivia_category_stats)
// — this is a pure read-and-summarize bridge, same spirit as Latin Lab's adapter: Trivia's
// own SM-2-style SRS and category tracking stay exactly as they are underneath.
import { getSupabase } from "@/lib/supabase";
import type { SubjectProgressAdapter } from "@/lib/tutor-core/progress-interface";
import type { WeakArea, DueItem, SubjectSnapshot } from "@/lib/tutor-core/types";

type ProgressRow = { total_answered: number; total_correct: number; last_played_date: string | null };
type CategoryStatRow = { category: string; answered: number; correct: number };
type SRSCardRow = { id: string; question: string; next_review: string };

async function getProgressRow(userEmail: string): Promise<ProgressRow | null> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_trivia_progress")
    .select("total_answered, total_correct, last_played_date")
    .eq("user_email", userEmail)
    .maybeSingle();
  return (data as ProgressRow) ?? null;
}

async function getCategoryStats(userEmail: string): Promise<CategoryStatRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_trivia_category_stats")
    .select("category, answered, correct")
    .eq("user_email", userEmail);
  return (data as CategoryStatRow[]) || [];
}

async function getDueSRSCards(userEmail: string): Promise<SRSCardRow[]> {
  const today = new Date().toISOString().split("T")[0];
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_trivia_srs_cards")
    .select("id, question, next_review")
    .eq("user_email", userEmail)
    .lte("next_review", today);
  return (data as SRSCardRow[]) || [];
}

export const triviaProgressAdapter: SubjectProgressAdapter = {
  subjectId: "trivia",

  async getWeakAreas(userEmail: string): Promise<WeakArea[]> {
    const stats = await getCategoryStats(userEmail);
    return stats
      .map((s) => ({ label: s.category, missCount: Math.max(0, s.answered - s.correct), lastMissedAt: null as string | null }))
      .filter((w) => w.missCount > 0)
      .sort((a, b) => b.missCount - a.missCount)
      .slice(0, 5);
  },

  async getDueItems(userEmail: string): Promise<DueItem[]> {
    const cards = await getDueSRSCards(userEmail);
    return cards.map((c) => ({ id: c.id, label: c.question.slice(0, 80), dueAt: c.next_review }));
  },

  async getSummaryForProfile(userEmail: string): Promise<SubjectSnapshot> {
    const [progress, weakAreas, dueCards] = await Promise.all([
      getProgressRow(userEmail),
      triviaProgressAdapter.getWeakAreas(userEmail),
      getDueSRSCards(userEmail),
    ]);
    const accuracy = progress && progress.total_answered > 0 ? progress.total_correct / progress.total_answered : null;

    return {
      subjectId: "trivia",
      accuracy,
      sampleSize: progress?.total_answered ?? 0,
      weakAreas,
      dueCount: dueCards.length,
      lastActivityAt: progress?.last_played_date ?? null,
    };
  },
};
