// Guitar's SubjectProgressAdapter — reads the chord-drill/session side of Guitar's
// tracking (mt_quiz_history/mt_wrong_answers, subject="guitar", same backend every other
// subject uses — see progress.ts's own header comment). Lesson completion/XP/streak stay
// localStorage-only per that file and aren't summarized here — this is honestly scoped to
// what the server actually has, not a reach into client-only state a server route can't see.
import { getSupabase } from "@/lib/supabase";
import type { SubjectProgressAdapter } from "@/lib/tutor-core/progress-interface";
import type { WeakArea, DueItem, SubjectSnapshot } from "@/lib/tutor-core/types";

const ROLLING_WINDOW = 20;
const SUBJECT = "guitar";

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

export const guitarProgressAdapter: SubjectProgressAdapter = {
  subjectId: "guitar",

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
    return [];
  },

  async getSummaryForProfile(userEmail: string): Promise<SubjectSnapshot> {
    const [rows, weakAreas] = await Promise.all([getRecentHistory(userEmail), guitarProgressAdapter.getWeakAreas(userEmail)]);
    const accuracy = rows.length > 0 ? rows.reduce((sum, r) => sum + r.percentage, 0) / rows.length / 100 : null;
    const lastActivityAt = rows[0]?.created_at ?? null;

    return {
      subjectId: "guitar",
      accuracy,
      sampleSize: rows.length,
      weakAreas,
      dueCount: 0,
      lastActivityAt,
    };
  },
};
