import type { SubjectUsage } from "@/lib/tutor-core/types";
import { subjectLabel } from "./subject-label";

// Real in-app time-on-page (mt_subject_usage via useSubjectTime), last 7 days — answers
// "what do I actually use/spend most time on" (Jacob, 2026-12-10) directly, as opposed to
// SubjectBreakdown's accuracy/last-active view or AmbientInsights' OS-level estimate.
function formatMinutes(min: number): string {
  if (min < 1) return "<1 min";
  if (min < 60) return `${Math.round(min)} min`;
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export default function TimeSpent({ usage }: { usage: SubjectUsage[] }) {
  const ranked = usage.filter((u) => u.minutes7d > 0);
  if (ranked.length === 0) return null;

  const totalMinutes = ranked.reduce((sum, u) => sum + u.minutes7d, 0);
  const max = Math.max(...ranked.map((u) => u.minutes7d));

  return (
    <div className="rounded-xl p-4 mb-4" style={{ background: "#1a1d2b", border: "1px solid #2a2d3d" }}>
      <p className="text-xs font-semibold mb-3" style={{ color: "#8a9bd8" }}>
        Where your time actually goes (last 7 days, {formatMinutes(totalMinutes)} total)
      </p>
      <div className="space-y-2.5">
        {ranked.map((u) => (
          <div key={u.subjectId}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span style={{ color: "#e8e6f0" }}>{subjectLabel(u.subjectId)}</span>
              <span className="text-xs" style={{ color: "#8087a0" }}>
                {formatMinutes(u.minutes7d)} · {u.visits7d} visit{u.visits7d === 1 ? "" : "s"}
              </span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: "#262a3d" }}>
              <div
                className="h-1.5 rounded-full"
                style={{ width: `${Math.max(4, (u.minutes7d / max) * 100)}%`, background: "#5a6bd8" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
