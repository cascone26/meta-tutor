// Server-only. Reads/writes mt_learner_profile — one row per (user, subject), written by
// each subject's own progress route after it writes its own subject-specific tables (see
// src/lib/latin-lab/progress-adapter.ts, Phase 5). Only ever import from an
// app/api/**/route.ts file, same convention as src/lib/latin-lab/server-progress.ts.
import { getSupabase } from "@/lib/supabase";
import { getPrepContact, isSyntheticSubject } from "@/lib/prep-store";
import type { SubjectSnapshot, LearnerProfile, AmbientInsight, SubjectUsage } from "./types";

type ProfileRow = {
  subject_id: string;
  accuracy: number | null;
  sample_size: number;
  weak_areas: SubjectSnapshot["weakAreas"];
  due_count: number;
  last_activity_at: string | null;
  updated_at: string;
};

type AmbientInsightRow = {
  peak_focus_hour: number | null;
  avg_session_minutes: number | null;
  sample_days: number;
  computed_at: string;
};

async function getAmbientInsight(userEmail: string): Promise<AmbientInsight | null> {
  const supabase = getSupabase();
  // peak-focus/session live in mt_ambient_insights; prep-contact lives in a synthetic
  // mt_learner_profile row (see prep-store.ts — no new columns needed since DDL isn't
  // reachable with the service key). Fetch both and merge.
  const [{ data }, prep] = await Promise.all([
    supabase
      .from("mt_ambient_insights")
      .select("peak_focus_hour, avg_session_minutes, sample_days, computed_at")
      .eq("user_email", userEmail)
      .maybeSingle(),
    getPrepContact(userEmail),
  ]);

  if (!data && prep.prepContactMinutes7d === null) return null;
  const row = (data || {}) as Partial<AmbientInsightRow>;
  return {
    peakFocusHour: row.peak_focus_hour ?? null,
    avgSessionMinutes: row.avg_session_minutes ?? null,
    sampleDays: row.sample_days ?? 0,
    prepContactMinutes7d: prep.prepContactMinutes7d,
    topPrepApps: prep.topPrepApps,
    computedAt: row.computed_at ?? new Date().toISOString(),
  };
}

export async function upsertSubjectSnapshot(userEmail: string, snapshot: SubjectSnapshot): Promise<void> {
  // Never let a real subject snapshot land on a synthetic "__…" row — those hold prep-store
  // payloads (prep tasks / prep-contact) in the same table, and an upsert would clobber them.
  if (isSyntheticSubject(snapshot.subjectId)) {
    throw new Error(`Refusing to upsert reserved synthetic subject_id: ${snapshot.subjectId}`);
  }
  const supabase = getSupabase();
  await supabase.from("mt_learner_profile").upsert(
    {
      user_email: userEmail,
      subject_id: snapshot.subjectId,
      accuracy: snapshot.accuracy,
      sample_size: snapshot.sampleSize,
      weak_areas: snapshot.weakAreas,
      due_count: snapshot.dueCount,
      last_activity_at: snapshot.lastActivityAt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_email,subject_id" }
  );
}

async function getUsage(userEmail: string): Promise<SubjectUsage[]> {
  // Mirrors /api/subject-usage's own GET rollup — duplicated rather than imported since
  // that route is the client-facing read path and this one is server-to-server inside
  // getLearnerProfile; see profile-aggregator.ts's own header comment on import scoping.
  const sevenDaysAgo = new Date(Date.now() - 7 * 86_400_000).toISOString().split("T")[0];
  const supabase = getSupabase();
  const { data } = await supabase
    .from("mt_subject_usage")
    .select("subject_id, usage_date, minutes, visits")
    .eq("user_email", userEmail)
    .gte("usage_date", sevenDaysAgo);

  const totals = new Map<string, SubjectUsage>();
  for (const row of data || []) {
    const t = totals.get(row.subject_id) ?? { subjectId: row.subject_id, minutes7d: 0, visits7d: 0, lastUsedAt: null };
    t.minutes7d += Number(row.minutes) || 0;
    t.visits7d += Number(row.visits) || 0;
    if (!t.lastUsedAt || row.usage_date > t.lastUsedAt) t.lastUsedAt = row.usage_date;
    totals.set(row.subject_id, t);
  }
  return [...totals.values()].sort((a, b) => b.minutes7d - a.minutes7d);
}

export async function getLearnerProfile(userEmail: string): Promise<LearnerProfile> {
  const supabase = getSupabase();
  const [{ data }, ambientInsight, usage] = await Promise.all([
    supabase
      .from("mt_learner_profile")
      .select("subject_id, accuracy, sample_size, weak_areas, due_count, last_activity_at, updated_at")
      .eq("user_email", userEmail),
    getAmbientInsight(userEmail),
    getUsage(userEmail),
  ]);

  // Drop the synthetic rows prep-store.ts uses for prep tasks / prep-contact — they
  // aren't real learnable subjects and must never show in the profile's subject list.
  const rows = ((data || []) as ProfileRow[]).filter((r) => !isSyntheticSubject(r.subject_id));
  const subjects: SubjectSnapshot[] = rows.map((r) => ({
    subjectId: r.subject_id,
    accuracy: r.accuracy,
    sampleSize: r.sample_size,
    weakAreas: r.weak_areas || [],
    dueCount: r.due_count,
    lastActivityAt: r.last_activity_at,
  }));

  const updatedAt = rows.reduce(
    (latest, r) => (r.updated_at > latest ? r.updated_at : latest),
    rows[0]?.updated_at ?? new Date(0).toISOString()
  );

  return { userEmail, subjects, usage, ambientInsight, updatedAt };
}
