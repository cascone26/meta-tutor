// Chess's SubjectProgressAdapter. Rolls up both of Chess's own subject-progress keys —
// "chess" (full games, percentage = real move accuracy from the eval-classifier) and
// "chess-puzzles" (tactics trainer) — into one "chess" entry, same rollup shape RCA uses
// for its per-class keys. Accuracy comes from games only (puzzle saves are only written
// on a correct solve, so their percentage is always 100 and not a meaningful signal);
// weak areas blend game weak-categories with puzzle-theme misses from mt_wrong_answers,
// so "you blunder in the opening" and "you keep missing pins" show up side by side.
import { getSupabase } from "@/lib/supabase";
import type { SubjectProgressAdapter } from "@/lib/tutor-core/progress-interface";
import type { WeakArea, DueItem, SubjectSnapshot } from "@/lib/tutor-core/types";

const ROLLING_WINDOW = 20;

type HistoryRow = { subject: string; percentage: number; weak_categories: string[]; created_at: string };
type WrongAnswerRow = { category: string | null; count: number; last_wrong: string };

async function getGameHistory(userEmail: string): Promise<HistoryRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_quiz_history")
    .select("subject, percentage, weak_categories, created_at")
    .eq("user_email", userEmail)
    .eq("subject", "chess")
    .order("created_at", { ascending: false })
    .limit(ROLLING_WINDOW);
  return (data as HistoryRow[]) || [];
}

async function getLatestPuzzleActivity(userEmail: string): Promise<string | null> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_quiz_history")
    .select("created_at")
    .eq("user_email", userEmail)
    .eq("subject", "chess-puzzles")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data?.created_at ?? null;
}

async function getPuzzleThemeMisses(userEmail: string): Promise<WrongAnswerRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_wrong_answers")
    .select("category, count, last_wrong")
    .eq("user_email", userEmail)
    .eq("subject", "chess-puzzles")
    .order("count", { ascending: false })
    .limit(5);
  return (data as WrongAnswerRow[]) || [];
}

export const chessProgressAdapter: SubjectProgressAdapter = {
  subjectId: "chess",

  async getWeakAreas(userEmail: string): Promise<WeakArea[]> {
    const [games, puzzleMisses] = await Promise.all([getGameHistory(userEmail), getPuzzleThemeMisses(userEmail)]);
    const counts: Record<string, { missCount: number; lastMissedAt: string | null }> = {};
    for (const r of games) {
      for (const c of r.weak_categories || []) {
        const cur = counts[c] ?? { missCount: 0, lastMissedAt: null };
        cur.missCount += 1;
        if (!cur.lastMissedAt || r.created_at > cur.lastMissedAt) cur.lastMissedAt = r.created_at;
        counts[c] = cur;
      }
    }
    for (const r of puzzleMisses) {
      if (!r.category) continue;
      const cur = counts[r.category] ?? { missCount: 0, lastMissedAt: null };
      cur.missCount += r.count;
      if (!cur.lastMissedAt || r.last_wrong > cur.lastMissedAt) cur.lastMissedAt = r.last_wrong;
      counts[r.category] = cur;
    }
    return Object.entries(counts)
      .sort((a, b) => b[1].missCount - a[1].missCount)
      .slice(0, 5)
      .map(([label, v]) => ({ label, missCount: v.missCount, lastMissedAt: v.lastMissedAt }));
  },

  async getDueItems(): Promise<DueItem[]> {
    return []; // no spaced-repetition concept for chess
  },

  async getSummaryForProfile(userEmail: string): Promise<SubjectSnapshot> {
    const [games, puzzleActivity, weakAreas] = await Promise.all([
      getGameHistory(userEmail),
      getLatestPuzzleActivity(userEmail),
      chessProgressAdapter.getWeakAreas(userEmail),
    ]);
    const accuracy = games.length > 0 ? games.reduce((sum, r) => sum + r.percentage, 0) / games.length / 100 : null;
    const lastActivityAt = [games[0]?.created_at ?? null, puzzleActivity].filter(Boolean).sort().reverse()[0] ?? null;

    return {
      subjectId: "chess",
      accuracy,
      sampleSize: games.length,
      weakAreas,
      dueCount: 0,
      lastActivityAt,
    };
  },
};
