"use client";

import { useState, useEffect } from "react";
import { getLectioForToday, LectioReading } from "@/lib/devotions-content/lectio";
import { recordActivityToday } from "@/lib/devotions/streak";

const STEPS: { key: keyof Pick<LectioReading, "lectio" | "meditatio" | "oratio" | "contemplatio">; label: string; latin: string }[] = [
  { key: "lectio", label: "Read", latin: "Lectio" },
  { key: "meditatio", label: "Reflect", latin: "Meditatio" },
  { key: "oratio", label: "Respond", latin: "Oratio" },
  { key: "contemplatio", label: "Rest", latin: "Contemplatio" },
];

export default function LectioPage() {
  const [reading, setReading] = useState<LectioReading | null>(null);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setReading(getLectioForToday());
  }, []);

  function markComplete() {
    recordActivityToday();
    setCompleted(true);
  }

  if (!reading) return null;

  const current = STEPS[step];

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Daily Contemplation</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>
          Lectio Divina — read, reflect, respond, and rest in a Gospel scene, four slow steps at a time.
        </p>
      </div>

      <div className="d-card p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-accent)" }}>
          Today's Passage
        </p>
        <p className="mt-1 font-medium" style={{ color: "var(--d-text)" }}>{reading.theme}</p>
        <p className="text-sm" style={{ color: "var(--d-accent)" }}>{reading.reference}</p>
        <p className="mt-3 text-sm leading-relaxed italic" style={{ color: "var(--d-muted)" }}>{reading.sceneSummary}</p>
        <p className="mt-3 text-xs" style={{ color: "var(--d-muted)" }}>
          Before continuing, open your Bible (or the Veritas Bible reader) to <strong>{reading.reference}</strong> and
          read the actual passage slowly, at least twice.
        </p>
      </div>

      {/* Step tabs */}
      <div className="flex gap-1.5">
        {STEPS.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setStep(i)}
            className="flex-1 rounded-lg py-2 text-center transition-colors"
            style={{
              background: i === step ? "var(--d-accent-wash)" : "var(--d-surface)",
              border: `1px solid ${i === step ? "var(--d-accent)" : "var(--d-border)"}`,
            }}
          >
            <p className="text-[10px] uppercase tracking-wider" style={{ color: i === step ? "var(--d-accent)" : "var(--d-muted)" }}>
              {s.latin}
            </p>
            <p className="text-xs font-medium" style={{ color: "var(--d-text)" }}>{s.label}</p>
          </button>
        ))}
      </div>

      <div className="d-card p-5">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-accent)" }}>
          {current.latin} — {current.label}
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>{reading[current.key]}</p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="d-btn-ghost disabled:opacity-30"
        >
          ← Previous
        </button>
        {step === STEPS.length - 1 ? (
          <button onClick={markComplete} disabled={completed} className="d-btn disabled:opacity-60">
            {completed ? "Logged for today ✓" : "Mark complete"}
          </button>
        ) : (
          <button
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            disabled={step === STEPS.length - 1}
            className="d-btn disabled:opacity-30"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
