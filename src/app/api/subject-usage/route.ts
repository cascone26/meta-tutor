import { NextRequest, NextResponse } from "next/server";
import { sessionEmail } from "@/lib/dev-auth";
import { getSupabase } from "@/lib/supabase";

// Cross-subject time-on-page tracking (Jacob, 2026-12-10: "track what I use or spend
// most time on"). Deliberately independent of each subject's own quiz/SRS backend —
// this is the one thing every subject can report regardless of how mature its own
// tracking is (works for Veritas/Devotions, which have no server-side tracking at all).
// Client flushes small increments via useSubjectTime(); this route just accumulates them
// into one row per (user, subject, day).

function today(): string {
  return new Date().toISOString().split("T")[0];
}

export async function POST(req: NextRequest) {
  const userEmail = await sessionEmail(req);
  if (!userEmail) return new Response("Unauthorized", { status: 401 });

  const body = await req.json().catch(() => null);
  const subjectId = body?.subjectId as string | undefined;
  const minutes = Number(body?.minutes);
  const isNewVisit = Boolean(body?.isNewVisit);
  if (!subjectId || !Number.isFinite(minutes) || minutes < 0) {
    return new Response("Bad payload", { status: 400 });
  }

  const supabase = getSupabase();
  const usageDate = today();

  const { data: existing, error: selErr } = await supabase
    .from("mt_subject_usage")
    .select("minutes, visits")
    .eq("user_email", userEmail)
    .eq("subject_id", subjectId)
    .eq("usage_date", usageDate)
    .maybeSingle();
  if (selErr) return new Response("Failed to read usage", { status: 500 });

  const nextMinutes = (existing?.minutes ?? 0) + minutes;
  const nextVisits = (existing?.visits ?? 0) + (isNewVisit ? 1 : 0);

  const { error: upErr } = await supabase.from("mt_subject_usage").upsert(
    {
      user_email: userEmail,
      subject_id: subjectId,
      usage_date: usageDate,
      minutes: nextMinutes,
      visits: nextVisits,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_email,subject_id,usage_date" }
  );
  if (upErr) return new Response("Failed to save usage", { status: 500 });

  return NextResponse.json({ ok: true });
}

export type SubjectUsageTotal = { subjectId: string; minutes7d: number; visits7d: number; lastUsedAt: string | null };

export async function GET(req: NextRequest) {
  const userEmail = await sessionEmail(req);
  if (!userEmail) return new Response("Unauthorized", { status: 401 });

  const sevenDaysAgo = new Date(Date.now() - 7 * 86_400_000).toISOString().split("T")[0];
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("mt_subject_usage")
    .select("subject_id, usage_date, minutes, visits")
    .eq("user_email", userEmail)
    .gte("usage_date", sevenDaysAgo);
  if (error) return new Response("Failed to load usage", { status: 500 });

  const totals = new Map<string, SubjectUsageTotal>();
  for (const row of data || []) {
    const t = totals.get(row.subject_id) ?? { subjectId: row.subject_id, minutes7d: 0, visits7d: 0, lastUsedAt: null };
    t.minutes7d += Number(row.minutes) || 0;
    t.visits7d += Number(row.visits) || 0;
    if (!t.lastUsedAt || row.usage_date > t.lastUsedAt) t.lastUsedAt = row.usage_date;
    totals.set(row.subject_id, t);
  }

  return NextResponse.json({ totals: [...totals.values()].sort((a, b) => b.minutes7d - a.minutes7d) });
}
