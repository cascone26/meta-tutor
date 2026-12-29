"use client";

// GCU teacher-licensure prep subject (Jacob-only, 2026-12-25). Two modes: Study
// (browse the real pedagogy concepts by licensure knowledge area) and Quiz (practice
// questions with explanations). Content is genuine elementary-ed licensure material —
// deliberately NOT fabricated GCU-internal syllabi (see lib/gcu/content.ts note).

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { GCU_TOPICS, GCU_QUIZ, GCU_AREAS, type GcuQuizQuestion } from "@/lib/gcu/content";

const ACCENT = "#9a7ee3";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function GcuPage() {
  const [mode, setMode] = useState<"study" | "quiz">("study");
  const [expanded, setExpanded] = useState<string | null>(GCU_TOPICS[0]?.id ?? null);
  const [areaFilter, setAreaFilter] = useState<string>("All");

  // Quiz state
  const [mounted, setMounted] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  useEffect(() => setMounted(true), []);

  const quizPool = useMemo<GcuQuizQuestion[]>(() => {
    const base = areaFilter === "All" ? GCU_QUIZ : GCU_QUIZ.filter((q) => q.area === areaFilter);
    // Shuffle question order AND each question's options — gated on mount so SSR/first
    // render stays deterministic (no hydration mismatch), same discipline as elsewhere.
    return mounted ? shuffle(base).map((q) => ({ ...q, options: shuffle(q.options) })) : base;
  }, [areaFilter, mounted]);

  const q = quizPool[qIdx % Math.max(quizPool.length, 1)];

  function pick(opt: string) {
    if (picked) return;
    setPicked(opt);
    setAnswered((a) => a + 1);
    if (opt === q.answer) setCorrect((c) => c + 1);
  }
  function nextQ() {
    setPicked(null);
    setQIdx((i) => i + 1);
  }
  function restartQuiz(area: string) {
    setAreaFilter(area);
    setQIdx(0);
    setPicked(null);
    setCorrect(0);
    setAnswered(0);
  }

  return (
    <div style={{ minHeight: "100dvh", background: "radial-gradient(ellipse 115% 70% at 50% -8%, rgba(154,126,227,0.20), transparent 56%), radial-gradient(ellipse 80% 50% at 92% 108%, rgba(120,90,200,0.14), transparent 60%), linear-gradient(180deg, #140a24 0%, #0b0616 100%)" }}>
      <div className="max-w-2xl mx-auto px-5 py-8">
        <Link href="/" className="inline-block text-xs mb-5" style={{ color: ACCENT }}>← Hub</Link>
        <h1 className="text-2xl font-bold mb-1" style={{ color: "#efe8ff" }}>GCU — Licensure Prep</h1>
        <p className="text-sm mb-5" style={{ color: "#9a8bc0" }}>
          The real knowledge domains elementary-education licensure programs and exams cover. Study the concepts, then quiz yourself.
        </p>

        <div className="flex gap-2 mb-6">
          <button onClick={() => setMode("study")} className="flex-1 rounded-lg py-2 text-sm font-medium"
            style={{ background: mode === "study" ? ACCENT : "#1d1430", color: mode === "study" ? "#fff" : "#9a8bc0", border: "1px solid #332a4a" }}>
            Study
          </button>
          <button onClick={() => setMode("quiz")} className="flex-1 rounded-lg py-2 text-sm font-medium"
            style={{ background: mode === "quiz" ? ACCENT : "#1d1430", color: mode === "quiz" ? "#fff" : "#9a8bc0", border: "1px solid #332a4a" }}>
            Quiz ({GCU_QUIZ.length})
          </button>
        </div>

        {mode === "study" ? (
          <div className="space-y-2.5">
            {GCU_TOPICS.map((topic) => {
              const isOpen = expanded === topic.id;
              return (
                <div key={topic.id} className="rounded-xl overflow-hidden" style={{ background: "linear-gradient(160deg, #221640, #160e28)", border: "1px solid #3a2f55", boxShadow: "0 6px 22px -10px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)" }}>
                  <div role="button" tabIndex={0}
                    onClick={() => setExpanded(isOpen ? null : topic.id)}
                    onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && setExpanded(isOpen ? null : topic.id)}
                    className="w-full cursor-pointer px-4 py-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm" style={{ color: "#efe8ff" }}>{topic.title}</span>
                      <span className="text-xs shrink-0" style={{ color: "#6a5d85" }}>{isOpen ? "▾" : "▸"}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] uppercase tracking-wide" style={{ color: ACCENT }}>{topic.area}</p>
                  </div>
                  {isOpen && (
                    <div className="px-4 pb-4 space-y-3" style={{ borderTop: "1px solid #332a4a" }}>
                      {topic.concepts.map((c) => (
                        <div key={c.id} className="pt-3">
                          <p className="text-sm font-semibold" style={{ color: "#efe8ff" }}>{c.term}</p>
                          <p className="text-xs mt-1 leading-relaxed" style={{ color: "#c9bce8" }}>{c.definition}</p>
                          <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "#9a8bc0" }}><span style={{ color: ACCENT }}>Why it matters: </span>{c.whyItMatters}</p>
                          <p className="text-xs mt-1.5 leading-relaxed italic" style={{ color: "#8a7bb0" }}>{c.example}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <div className="flex gap-1.5 mb-4 flex-wrap">
              {["All", ...GCU_AREAS].map((a) => (
                <button key={a} onClick={() => restartQuiz(a)}
                  className="text-[11px] px-2 py-1 rounded-full font-medium"
                  style={{ background: areaFilter === a ? ACCENT : "#1d1430", color: areaFilter === a ? "#fff" : "#9a8bc0", border: "1px solid #332a4a" }}>
                  {a}
                </button>
              ))}
            </div>

            <p className="text-xs mb-3" style={{ color: "#9a8bc0" }}>Score: {correct} / {answered}</p>

            {q && (
              <div className="rounded-xl p-5" style={{ background: "linear-gradient(160deg, #221640, #160e28)", border: "1px solid #3a2f55", boxShadow: "0 6px 22px -10px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)" }}>
                <p className="text-[10px] uppercase tracking-wide mb-2" style={{ color: ACCENT }}>{q.area}</p>
                <h2 className="text-base font-semibold mb-4 leading-snug" style={{ color: "#efe8ff" }}>{q.question}</h2>
                <div className="space-y-2 mb-4">
                  {q.options.map((opt) => {
                    const isPicked = picked === opt;
                    const isAnswer = picked !== null && opt === q.answer;
                    const wrong = isPicked && !isAnswer;
                    return (
                      <button key={opt} onClick={() => pick(opt)} disabled={picked !== null}
                        className="w-full text-left rounded-lg px-4 py-2.5 text-sm"
                        style={{
                          background: isAnswer ? "#1e3a24" : wrong ? "#3a1e2a" : "#15102a",
                          color: isAnswer ? "#8fe0a0" : wrong ? "#e08fb0" : "#d8cdec",
                          border: `1px solid ${isAnswer ? "#3a6b45" : wrong ? "#6b3a4a" : "#332a4a"}`,
                          opacity: picked !== null && !isAnswer && !wrong ? 0.5 : 1,
                        }}>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== null && (
                  <>
                    <div className="rounded-lg p-3 mb-3" style={{ background: "#15102a", border: "1px solid #332a4a" }}>
                      <p className="text-xs leading-relaxed" style={{ color: "#c9bce8" }}>{q.explanation}</p>
                    </div>
                    <button onClick={nextQ} className="w-full rounded-xl py-3 font-bold" style={{ background: ACCENT, color: "#fff" }}>
                      Next question →
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
