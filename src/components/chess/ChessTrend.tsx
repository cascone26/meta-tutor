import type { QuizResult } from "@/lib/subject-progress";

// Real move-accuracy trend from completed games (percentage = accuracyFromClasses() in
// ChessGame.tsx, already computed per game — this just visualizes it over time instead of
// letting it sit unused in mt_quiz_history). No sparkline existed anywhere in Chess before;
// the weak-areas panel said *what* you get wrong but never *whether it's improving*.
export default function ChessTrend({ history }: { history: QuizResult[] }) {
  if (history.length < 2) return null;

  // history is newest-first (see getSubjectProgress); chart wants oldest-first.
  const recent = history.slice(0, 20).slice().reverse();
  const w = 280;
  const h = 48;
  const points = recent.map((g, i) => {
    const x = recent.length === 1 ? w / 2 : (i / (recent.length - 1)) * w;
    const y = h - (g.percentage / 100) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const firstHalf = recent.slice(0, Math.ceil(recent.length / 2));
  const secondHalf = recent.slice(Math.ceil(recent.length / 2));
  const avg = (rows: QuizResult[]) => rows.reduce((s, r) => s + r.percentage, 0) / rows.length;
  const delta = secondHalf.length > 0 && firstHalf.length > 0 ? Math.round(avg(secondHalf) - avg(firstHalf)) : 0;
  const latestAvg = Math.round(avg(recent.slice(-10)));

  return (
    <div className="rounded-xl p-4 mb-4" style={{ background: "#182620", border: "1px solid #24382c" }}>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-semibold" style={{ color: "#e0e8e2" }}>Accuracy trend (last {recent.length} games)</h2>
        <span className="text-xs font-medium" style={{ color: delta >= 0 ? "#7ac48a" : "#e08a8a" }}>
          {delta > 0 ? `↑ ${delta}` : delta < 0 ? `↓ ${Math.abs(delta)}` : "→ steady"}
        </span>
      </div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: "block" }}>
        <polyline points={points.join(" ")} fill="none" stroke="#6fae82" strokeWidth={2} />
      </svg>
      <p className="text-xs mt-1.5" style={{ color: "#6f8a79" }}>Avg accuracy over your last 10: {latestAvg}%</p>
    </div>
  );
}
