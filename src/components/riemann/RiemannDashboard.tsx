"use client";

import { useEffect, useState } from "react";
import { riemannContent } from "@/lib/riemann-content";
import { getSavedLessonN } from "@/lib/riemann-lesson-pointer";
import { getSubjectProgress } from "@/lib/subject-progress";

// Home view for Riemann — same problem Latin Lab had before its 12/5 rebuild: dropping
// straight into "wherever you left off" with zero overview made the whole 12-lesson arc
// invisible, no sense of progress, nothing pulling you back. Copies that dashboard's
// stat-tiles + "Continue" + full browsable list pattern rather than inventing a new one
// (Jacob, 2026-12-10: Riemann is "not something I've really gone on").
export default function RiemannDashboard({ onEnter }: { onEnter: (lessonN: number) => void }) {
  const total = riemannContent.lessons.length;
  const [savedN, setSavedN] = useState(1);
  const [stats, setStats] = useState<{ sampleSize: number; accuracy: number | null }>({ sampleSize: 0, accuracy: null });

  useEffect(() => {
    setSavedN(getSavedLessonN(total));
    getSubjectProgress("riemann")
      .then((p) => {
        const pct = p.history.length > 0 ? p.history.reduce((s, h) => s + h.percentage, 0) / p.history.length : null;
        setStats({ sampleSize: p.history.length, accuracy: pct !== null ? Math.round(pct) : null });
      })
      .catch(() => {}); // soft stat tile — a failure just means it stays at "—", not a false claim
  }, [total]);

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-6">
        <StatTile label="Lesson" value={`${savedN} / ${total}`} />
        <StatTile label="Checks run" value={String(stats.sampleSize)} />
        <StatTile label="Accuracy" value={stats.accuracy !== null ? `${stats.accuracy}%` : "—"} />
      </div>

      <button
        onClick={() => onEnter(savedN)}
        className="w-full text-sm font-semibold rounded-xl px-4 py-3 mb-6"
        style={{ background: "#2a3358", color: "#e0c07a", border: "1px solid #3a4580" }}
      >
        {savedN === 1 ? "Start Lesson 1" : `Continue — Lesson ${savedN}`}
      </button>

      <p className="text-xs font-semibold mb-2" style={{ color: "#8b93c4" }}>All lessons</p>
      <div className="space-y-1.5">
        {riemannContent.lessons.map((lesson) => {
          const preview = lesson.sections[0]?.text ?? "";
          const state = lesson.n < savedN ? "done" : lesson.n === savedN ? "current" : "upcoming";
          return (
            <button
              key={lesson.n}
              onClick={() => onEnter(lesson.n)}
              className="w-full text-left rounded-xl px-3 py-2.5 flex items-start gap-3"
              style={{
                background: state === "current" ? "#232c52" : "#1c2440",
                border: `1px solid ${state === "current" ? "#4a56a0" : "#2a3358"}`,
                opacity: state === "upcoming" ? 0.75 : 1,
              }}
            >
              <span
                className="text-xs font-bold shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                style={{
                  background: state === "done" ? "#2f4d3a" : state === "current" ? "#4a3a1a" : "#232c52",
                  color: state === "done" ? "#7ac48a" : state === "current" ? "#e0c07a" : "#8b93c4",
                }}
              >
                {state === "done" ? "✓" : lesson.n}
              </span>
              <span>
                <span className="text-sm font-medium block" style={{ color: "#e6e6f0" }}>Lesson {lesson.n}</span>
                <span className="text-xs block mt-0.5" style={{ color: "#8b93c4" }}>
                  {preview.length > 90 ? `${preview.slice(0, 90)}…` : preview}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl p-3 text-center" style={{ background: "#1c2440", border: "1px solid #2a3358" }}>
      <p className="text-lg font-bold" style={{ color: "#e6e6f0" }}>{value}</p>
      <p className="text-[11px]" style={{ color: "#8b93c4" }}>{label}</p>
    </div>
  );
}
