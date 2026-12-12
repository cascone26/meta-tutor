// Praxis's SubjectProgressAdapter — same generic subject-progress backend as
// Chess/Riemann/Guitar (subject="praxis"), added 2026-12-11 after an earlier attempt
// (branch wip/jacob-2026-10-06-todaycompact-praxis-streaks) built a one-off synthetic-row
// sync route that was never merged and is now 2+ months stale. Rebuilt fresh against the
// current adapter pattern instead of reviving that branch. Praxis's per-question Leitner
// mastery (box 0-5, PraxisProgress) stays exactly as it is in localStorage — this only
// adds the missing cross-device signal: session-level accuracy and weak subtest/difficulty
// tags, same as every other subject that adopted this pattern this session.
import { getSupabase } from "@/lib/supabase";
import type { SubjectProgressAdapter } from "@/lib/tutor-core/progress-interface";
import type { WeakArea, DueItem, SubjectSnapshot } from "@/lib/tutor-core/types";

const ROLLING_WINDOW = 20;
const SUBJECT = "praxis";

type HistoryRow = { percentage: number; weak_categories: string[]; created_at: string };

async function getRecentHistory(userEmail: string): Promise<HistoryRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_quiz_history")
    .select("percentage, weak_categories, created_at")
    .eq("user_email", userEmail)
    .eq("subject", SUBJECT)
    .order("created_at", { ascending: false })
    .limit(ROLLING_WINDOW);
  return (data as HistoryRow[]) || [];
}

export const praxisProgressAdapter: SubjectProgressAdapter = {
  subjectId: "praxis",

  async getWeakAreas(userEmail: string): Promise<WeakArea[]> {
    const rows = await getRecentHistory(userEmail);
    const counts: Record<string, { missCount: number; lastMissedAt: string | null }> = {};
    for (const r of rows) {
      for (const c of r.weak_categories || []) {
        const cur = counts[c] ?? { missCount: 0, lastMissedAt: null };
        cur.missCount += 1;
        if (!cur.lastMissedAt || r.created_at > cur.lastMissedAt) cur.lastMissedAt = r.created_at;
        counts[c] = cur;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1].missCount - a[1].missCount)
      .slice(0, 5)
      .map(([label, v]) => ({ label, missCount: v.missCount, lastMissedAt: v.lastMissedAt }));
  },

  async getDueItems(): Promise<DueItem[]> {
    return []; // Praxis's Leitner mastery is tracked locally, no server-side due concept
  },

  async getSummaryForProfile(userEmail: string): Promise<SubjectSnapshot> {
    const [rows, weakAreas] = await Promise.all([getRecentHistory(userEmail), praxisProgressAdapter.getWeakAreas(userEmail)]);
    const accuracy = rows.length > 0 ? rows.reduce((sum, r) => sum + r.percentage, 0) / rows.length / 100 : null;
    const lastActivityAt = rows[0]?.created_at ?? null;

    return {
      subjectId: "praxis",
      accuracy,
      sampleSize: rows.length,
      weakAreas,
      dueCount: 0,
      lastActivityAt,
    };
  },
};
