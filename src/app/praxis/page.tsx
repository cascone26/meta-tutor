"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  PraxisQuestion,
  PraxisSubtest,
  PraxisProgress,
  PraxisDifficulty,
  PRAXIS_SUBTESTS,
  PRAXIS_SUBTEST_ORDER,
  PRAXIS_DEADLINE,
  PRAXIS_APPOINTMENT,
  QUIZ_SIZES,
  TIMER_OPTIONS,
  DIFFICULTY_ORDER,
  getRandomQuestions,
  getBySubtest,
  getSubtestCounts,
  filterByDifficulty,
  shuffle,
  loadProgress,
  saveProgress,
  recordAnswer,
  subtestReadiness,
} from "@/lib/praxis";
import { saveResult, logWrongAnswer } from "@/lib/subject-progress";

type Phase = "hub" | "playing" | "results";
type Scope = PraxisSubtest | "all";
type DifficultyScope = PraxisDifficulty | "all";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysUntil(dateISO: string): number {
  const now = new Date();
  const target = new Date(dateISO + "T00:00:00");
  return Math.ceil((target.getTime() - now.getTime()) / 86400000);
}

interface AnswerLog {
  q: PraxisQuestion;
  chosen: number;
  correct: boolean;
}

export default function PraxisPage() {
  const [phase, setPhase] = useState<Phase>("hub");
  const [progress, setProgress] = useState<PraxisProgress>(() => loadProgress());
  const [quizSize, setQuizSize] = useState<number>(15);
  const [timer, setTimer] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<DifficultyScope>("all");

  // session state
  const [questions, setQuestions] = useState<PraxisQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [log, setLog] = useState<AnswerLog[]>([]);
  const [remaining, setRemaining] = useState<number>(0);
  const [sessionMeta, setSessionMeta] = useState<{ scope: Scope; mode: "practice" | "review" } | null>(null);

  const counts = useMemo(() => getSubtestCounts(), []);
  const days = daysUntil(PRAXIS_DEADLINE);
  const daysToTest = daysUntil(PRAXIS_APPOINTMENT.date);

  // reload progress from storage on mount (in case another tab changed it)
  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const startSession = useCallback(
    (scope: Scope, mode: "practice" | "review") => {
      let pool: PraxisQuestion[];
      const base = filterByDifficulty(getBySubtest(scope), difficulty);
      const fallback = getBySubtest(scope); // ignore difficulty filter if it empties the pool
      if (mode === "review") {
        // questions answered wrong recently (Leitner box 1) or never mastered
        const weak = base.filter((q) => {
          const c = progress.cards[q.id];
          return c && c.seen > 0 && c.box <= 2;
        });
        const source = weak.length ? weak : base.length ? base : fallback;
        pool = shuffle(source).slice(0, quizSize);
      } else {
        // prefer least-seen questions for practice
        const bank = base.length ? base : fallback;
        const sorted = [...bank].sort((a, b) => {
          const ca = progress.cards[a.id]?.seen ?? 0;
          const cb = progress.cards[b.id]?.seen ?? 0;
          return ca - cb;
        });
        const leastSeen = sorted.slice(0, Math.max(quizSize * 3, quizSize));
        pool = shuffle(leastSeen).slice(0, quizSize);
        if (pool.length === 0) pool = getRandomQuestions(quizSize, scope);
      }
      if (pool.length === 0) return;
      setQuestions(pool);
      setIdx(0);
      setChosen(null);
      setLog([]);
      setRemaining(timer);
      setSessionMeta({ scope, mode });
      setPhase("playing");
    },
    [progress, quizSize, timer, difficulty]
  );

  const current = questions[idx];

  const submitAnswer = useCallback(
    (choice: number) => {
      if (chosen !== null || !current) return;
      const correct = choice === current.answer;
      setChosen(choice);
      setLog((l) => [...l, { q: current, chosen: choice, correct }]);
      setProgress((p) => {
        const next = recordAnswer(p, current, correct, todayISO());
        saveProgress(next);
        return next;
      });
      if (!correct) {
        logWrongAnswer(
          "praxis",
          current.question.slice(0, 80),
          current.options[current.answer],
          current.subtest,
          current.difficulty
        ).catch((e) => console.error("logWrongAnswer failed:", e));
      }
    },
    [chosen, current]
  );

  const next = useCallback(() => {
    if (chosen === null) return;
    if (idx + 1 >= questions.length) {
      setProgress((p) => {
        const finished = { ...p, sessions: p.sessions + 1 };
        saveProgress(finished);
        return finished;
      });
      const score = log.filter((l) => l.correct).length;
      const total = log.length;
      const wrong = log.filter((l) => !l.correct);
      saveResult("praxis", {
        mode: sessionMeta ? `${sessionMeta.mode}:${sessionMeta.scope}` : "practice",
        date: new Date().toLocaleDateString(),
        timestamp: Date.now(),
        score,
        total,
        percentage: total ? Math.round((score / total) * 100) : 0,
        weakTerms: wrong.map((l) => l.q.question.slice(0, 80)),
        // Blends subtest AND difficulty in one list (same pattern as Chess's
        // phase+severity tags) — "where" and "how hard" the misses were.
        weakCategories: Array.from(new Set(wrong.flatMap((l) => [l.q.subtest, l.q.difficulty]))),
      }).catch((e) => console.error("saveResult failed:", e));
      setPhase("results");
    } else {
      setIdx((i) => i + 1);
      setChosen(null);
      setRemaining(timer);
    }
  }, [chosen, idx, questions.length, timer, log, sessionMeta]);

  // per-question countdown timer
  useEffect(() => {
    if (phase !== "playing" || timer === 0 || chosen !== null) return;
    if (remaining <= 0) {
      submitAnswer(-1); // time out → counts wrong
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timer, chosen, remaining, submitAnswer]);

  // keyboard: 1-4 to answer, Enter/Space to advance
  useEffect(() => {
    if (phase !== "playing") return;
    function handler(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (chosen === null && current) {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= current.options.length) {
          submitAnswer(n - 1);
          e.preventDefault();
        }
      } else if (chosen !== null && (e.key === "Enter" || e.key === " ")) {
        next();
        e.preventDefault();
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [phase, chosen, current, submitAnswer, next]);

  // ─── HUB ──────────────────────────────────────────────────────────────────
  if (phase === "hub") {
    const sessionsSummary = `${progress.totalAnswered} answered · ${
      progress.totalAnswered
        ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
        : 0
    }% correct · ${progress.sessions} sessions`;

    return (
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "2rem 1.25rem 4rem" }}>
        <header style={{ marginBottom: "1.5rem" }}>
          <div style={{ fontSize: 13, color: "var(--muted)", letterSpacing: 0.4, textTransform: "uppercase" }}>
            Praxis 7001 · Elementary Education
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 700, margin: "0.35rem 0 0.5rem" }}>
            Multiple Subjects Prep
          </h1>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "0.4rem 0.85rem",
              borderRadius: 999,
              background: days <= 30 ? "rgba(200,80,80,0.14)" : "var(--accent-light)",
              color: days <= 30 ? "#c85050" : "var(--accent)",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {days > 0 ? `${days} days to the Feb 1, 2027 exam deadline` : "Deadline passed — reschedule ASAP"}
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "0.4rem 0.85rem",
              borderRadius: 999,
              background: "rgba(80,160,100,0.14)",
              color: "#4f9e6a",
              fontWeight: 600,
              fontSize: 14,
              marginLeft: 8,
            }}
          >
            ✓ Booked: {PRAXIS_APPOINTMENT.location}, {daysToTest > 0 ? `${daysToTest} days away` : "today"} — Dec 15, {PRAXIS_APPOINTMENT.time}
          </div>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 10 }}>{sessionsSummary}</p>
        </header>

        <RegisterInfo days={days} />
        <StruggleInfo />

        {/* session controls */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            padding: "1rem 1.15rem",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            marginBottom: "1.5rem",
          }}
        >
          <Control label="Questions">
            {QUIZ_SIZES.map((s) => (
              <Pill key={s} active={quizSize === s} onClick={() => setQuizSize(s)}>
                {s}
              </Pill>
            ))}
          </Control>
          <Control label="Timer / question">
            {TIMER_OPTIONS.map((t) => (
              <Pill key={t} active={timer === t} onClick={() => setTimer(t)}>
                {t === 0 ? "Off" : `${t}s`}
              </Pill>
            ))}
          </Control>
          <Control label="Difficulty">
            {(["all", ...DIFFICULTY_ORDER] as DifficultyScope[]).map((d) => (
              <Pill key={d} active={difficulty === d} onClick={() => setDifficulty(d)}>
                {d === "all" ? "All" : d[0].toUpperCase() + d.slice(1)}
              </Pill>
            ))}
          </Control>
        </div>

        {/* subtest cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
          {PRAXIS_SUBTEST_ORDER.map((s) => {
            const meta = PRAXIS_SUBTESTS[s];
            const r = subtestReadiness(progress, s);
            const passed = r.touched > 0 && r.scaled >= meta.passing;
            const close = r.touched > 0 && !passed && r.scaled >= meta.passing - 10;
            const barColor = passed ? "var(--success)" : close ? "#d1a13a" : "var(--accent)";
            return (
              <div
                key={s}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: "1.1rem 1.15rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontWeight: 700, fontSize: 17 }}>{meta.name}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>{meta.code}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", margin: 0, lineHeight: 1.45 }}>{meta.blurb}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: "0.2rem 0.55rem",
                      borderRadius: 999,
                      background: meta.firstAttemptPassRate <= 0.7 ? "rgba(200,80,80,0.12)" : "var(--surface-hover)",
                      color: meta.firstAttemptPassRate <= 0.7 ? "#c85050" : "var(--muted)",
                    }}
                    title="Reported first-attempt pass rate (Education Week / test-prep aggregation of ETS data, not an official ETS figure)"
                  >
                    ~{Math.round(meta.firstAttemptPassRate * 100)}% pass 1st try
                  </span>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: "0.2rem 0.55rem",
                      borderRadius: 999,
                      background: "var(--surface-hover)",
                      color: "var(--muted)",
                    }}
                    title="Real exam pacing, computed from ETS's published question count and time per subtest"
                  >
                    {meta.secPerQuestion}s/question on test day
                  </span>
                </div>

                {/* readiness meter */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: "var(--muted)" }}>
                      {r.touched > 0 ? `Est. ${r.scaled} / need ${meta.passing}` : `Passing: ${meta.passing}`}
                    </span>
                    <span style={{ color: "var(--muted)" }}>
                      {r.touched}/{r.total} seen
                    </span>
                  </div>
                  <div style={{ height: 8, background: "var(--surface-hover)", borderRadius: 999, overflow: "hidden", position: "relative" }}>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: `${Math.min(100, ((r.scaled - 100) / 100) * 100)}%`,
                        background: barColor,
                        borderRadius: 999,
                        transition: "width 0.4s",
                      }}
                    />
                    {/* passing line marker */}
                    <div
                      style={{
                        position: "absolute",
                        top: -2,
                        bottom: -2,
                        left: `${((meta.passing - 100) / 100) * 100}%`,
                        width: 2,
                        background: "var(--foreground)",
                        opacity: 0.55,
                      }}
                    />
                  </div>
                  {passed && (
                    <div style={{ fontSize: 12, color: "var(--success)", fontWeight: 600, marginTop: 5 }}>
                      On track ✓
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
                  <button onClick={() => startSession(s, "practice")} style={primaryBtn}>
                    Practice
                  </button>
                  <button onClick={() => startSession(s, "review")} style={ghostBtn}>
                    Review weak
                  </button>
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{counts[s]} questions</div>
              </div>
            );
          })}
        </div>

        {/* mixed diagnostic */}
        <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button onClick={() => startSession("all", "practice")} style={{ ...primaryBtn, padding: "0.7rem 1.4rem" }}>
            Mixed diagnostic ({counts["all"]} Q pool)
          </button>
          <button onClick={() => startSession("all", "review")} style={{ ...ghostBtn, padding: "0.7rem 1.4rem" }}>
            Review all weak spots
          </button>
        </div>

        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 22, lineHeight: 1.5 }}>
          Readiness is a study estimate (coverage × mastery mapped to the 100–200 scale), not an official
          predicted score. The dark line on each meter marks the Kansas passing score. Questions from the
          existing exam-prep bank + a verified seed set.
        </p>
      </div>
    );
  }

  // ─── PLAYING ────────────────────────────────────────────────────────────────
  if (phase === "playing" && current) {
    const meta = PRAXIS_SUBTESTS[current.subtest];
    return (
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1.25rem 4rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
            {meta.name} · {idx + 1}/{questions.length}
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 0.3,
                padding: "0.1rem 0.5rem",
                borderRadius: 999,
                background:
                  current.difficulty === "hard"
                    ? "rgba(200,80,80,0.14)"
                    : current.difficulty === "medium"
                    ? "rgba(209,161,58,0.16)"
                    : "rgba(80,160,100,0.14)",
                color:
                  current.difficulty === "hard" ? "#c85050" : current.difficulty === "medium" ? "#b4860f" : "#4f9e6a",
              }}
            >
              {current.difficulty}
            </span>
          </span>
          {timer > 0 && chosen === null && (
            <span style={{ fontSize: 13, fontWeight: 700, color: remaining <= 5 ? "#c85050" : "var(--muted)" }}>
              {remaining}s
            </span>
          )}
        </div>
        <div style={{ height: 6, background: "var(--surface-hover)", borderRadius: 999, marginBottom: 22, overflow: "hidden" }}>
          <div style={{ width: `${(idx / questions.length) * 100}%`, height: "100%", background: "var(--accent)", transition: "width 0.3s" }} />
        </div>

        {current.passage && (
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "0.9rem 1.05rem",
              fontSize: 15,
              lineHeight: 1.55,
              marginBottom: 16,
              color: "var(--foreground)",
            }}
          >
            {current.passage}
          </div>
        )}

        <h2 style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.4, margin: "0 0 18px" }}>{current.question}</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {current.options.map((opt, i) => {
            const isChosen = chosen === i;
            const isAnswer = current.answer === i;
            let bg = "var(--surface)";
            let border = "1px solid var(--border)";
            if (chosen !== null) {
              if (isAnswer) {
                bg = "rgba(106,176,112,0.16)";
                border = "1px solid var(--success)";
              } else if (isChosen) {
                bg = "rgba(200,80,80,0.14)";
                border = "1px solid #c85050";
              }
            }
            return (
              <button
                key={i}
                onClick={() => submitAnswer(i)}
                disabled={chosen !== null}
                style={{
                  textAlign: "left",
                  padding: "0.85rem 1rem",
                  borderRadius: 11,
                  background: bg,
                  border,
                  color: "var(--foreground)",
                  fontSize: 15,
                  cursor: chosen === null ? "pointer" : "default",
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  transition: "background 0.15s, border 0.15s",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: "var(--surface-hover)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "var(--muted)",
                  }}
                >
                  {i + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {chosen !== null && (
          <div
            style={{
              marginTop: 18,
              padding: "0.95rem 1.1rem",
              borderRadius: 12,
              background: "var(--accent-light)",
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: 6, color: chosen === current.answer ? "var(--success)" : "#c85050" }}>
              {chosen === current.answer ? "Correct" : chosen === -1 ? "Time's up" : "Not quite"}
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, margin: 0, color: "var(--foreground)" }}>{current.explanation}</p>
            <button onClick={next} style={{ ...primaryBtn, marginTop: 12 }}>
              {idx + 1 >= questions.length ? "See results" : "Next"} ↵
            </button>
          </div>
        )}

        <button onClick={() => setPhase("hub")} style={{ ...ghostBtn, marginTop: 22 }}>
          Exit to hub
        </button>
      </div>
    );
  }

  // ─── RESULTS ────────────────────────────────────────────────────────────────
  const correctCount = log.filter((l) => l.correct).length;
  const pct = log.length ? Math.round((correctCount / log.length) * 100) : 0;
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1.25rem 4rem" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Session complete</h1>
      <p style={{ fontSize: 18, color: "var(--muted)", marginBottom: 20 }}>
        {correctCount}/{log.length} correct · {pct}%
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {log.map((l, i) => (
          <details
            key={i}
            style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 11, padding: "0.75rem 0.95rem" }}
          >
            <summary style={{ cursor: "pointer", fontSize: 14, display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ color: l.correct ? "var(--success)" : "#c85050", fontWeight: 700 }}>
                {l.correct ? "✓" : "✗"}
              </span>
              <span style={{ flex: 1 }}>{l.q.question}</span>
            </summary>
            <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.55 }}>
              <div style={{ color: "var(--success)", marginBottom: 4 }}>
                Answer: {l.q.options[l.q.answer]}
              </div>
              {!l.correct && l.chosen >= 0 && (
                <div style={{ color: "#c85050", marginBottom: 4 }}>You chose: {l.q.options[l.chosen]}</div>
              )}
              <p style={{ margin: 0, color: "var(--muted)" }}>{l.q.explanation}</p>
            </div>
          </details>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setPhase("hub")} style={primaryBtn}>
          Back to hub
        </button>
      </div>
    </div>
  );
}

// ─── small style helpers ──────────────────────────────────────────────────────
const primaryBtn: React.CSSProperties = {
  background: "var(--accent)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  padding: "0.55rem 1.1rem",
  fontWeight: 600,
  fontSize: 14,
  cursor: "pointer",
};

const ghostBtn: React.CSSProperties = {
  background: "transparent",
  color: "var(--accent)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: "0.55rem 1.1rem",
  fontWeight: 600,
  fontSize: 14,
  cursor: "pointer",
};

// ─── real-exam registration info (verified against ets.org + the GCU FEC email, 2026-12-03;
// Bridge Assessment + official "Teaching Reading" (7002) name re-verified against praxis.ets.org
// and the Kansas qualifying-score tool, 2026-12-08) ──
const PRAXIS_FEES: { code: string; name: string; fee: number }[] = [
  { code: "7002", name: "Teaching Reading", fee: 85 },
  { code: "7003", name: "Mathematics", fee: 64 },
  { code: "7004", name: "Social Studies", fee: 64 },
  { code: "7005", name: "Science", fee: 64 },
];
const PRAXIS_BUNDLE_FEE = 220; // all 4 registered together, same ETS appointment window
const PRAXIS_SEPARATE_TOTAL = PRAXIS_FEES.reduce((sum, t) => sum + t.fee, 0);

function RegisterInfo({ days }: { days: number }) {
  const urgent = days <= 60;
  return (
    <div
      style={{
        background: urgent ? "rgba(200,80,80,0.08)" : "var(--surface)",
        border: `1px solid ${urgent ? "rgba(200,80,80,0.35)" : "var(--border)"}`,
        borderRadius: 14,
        padding: "1.15rem 1.25rem",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>Registration reference — already booked for Dec 15</span>
        <a
          href="https://praxis.ets.org/test-taker/register-process.html"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...primaryBtn, textDecoration: "none", display: "inline-block" }}
        >
          Register on ETS.org →
        </a>
      </div>

      {urgent && (
        <p style={{ fontSize: 13, color: "#c85050", fontWeight: 600, marginTop: 10, marginBottom: 0 }}>
          A failed subtest means a 30-day wait to retake + up to 6 weeks for the score report. With {days} days
          left, sit for all 4 subtests as soon as a seat is open — a first-attempt fail discovered late can
          blow past Feb 1 before a retake score could land.
        </p>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, marginTop: 14 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            How much
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.6, color: "var(--foreground)" }}>
            {PRAXIS_FEES.map((t) => (
              <li key={t.code}>
                {t.code} {t.name} — ${t.fee}
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 13, marginTop: 6, marginBottom: 0 }}>
            <strong>${PRAXIS_BUNDLE_FEE} if all 4 are registered together</strong> (vs ${PRAXIS_SEPARATE_TOTAL}
            booked separately) — same ETS checkout, same or different appointment dates.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Where
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            Nearest centers: <strong>Overland Park, KS</strong> (APCN-5338, 11880 College Blvd) or an
            ETS-authorized center on the Kansas City, MO side. Pick the exact seat/date by city or ZIP during
            checkout at ets.org/praxis — availability varies by week.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            How
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            Register/schedule online at ets.org/praxis (phone registration adds a $35 surcharge). After
            passing, upload the official score report yourself — GCU Portal → Upload Documents →
            Content Knowledge Exam Upload. ETS only sends GCU a pass/fail flag, not the score report itself.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Fee waiver
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            ETS waives one Subject Assessment/year if you're on financial aid with a FAFSA EFC ≤ $3,000 — form
            + current Enrollment Verification Certificate to PraxisFeeWaiver@ets.org. One-per-year, limited
            slots per test date, first-come.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Near-miss safety net
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            <strong>Praxis Bridge</strong> applies to 7003, 7004, and 7005 only (not 7002). If you score
            within 1 SEM of the Kansas passing line (~5-9 points short), ETS contacts you automatically to
            offer a 45-minute Bridge module instead of a full retake — much faster than the 30-day retake
            wait. No action needed to opt in; just don't assume a near-miss means redoing the whole test.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── where candidates actually struggle (researched 2026-12-08) ──────────────
// Sourced from ETS's own "Understanding Your Praxis Scores 2025-26" (SEM/APR
// by subtest, exam-day calculator policy) + Education Week/test-prep
// aggregation of first-attempt subtest pass rates (secondary, flagged as
// such). The counter-intuitive finding: Science and Social Studies have the
// LOWEST first-attempt pass rates (~66%), not Math (~74%) despite Math having
// the widest score spread (SEM 9.2, APR 33pts) — Math test-takers vary more,
// but still pass more often on the first try than Science/Social candidates.
// No ETS-published breakdown exists below the whole-subtest level (e.g. which
// specific Math or Science topics drive misses) — flagged honestly below.
function StruggleInfo() {
  const bySubtest = PRAXIS_SUBTEST_ORDER.map((s) => ({ s, meta: PRAXIS_SUBTESTS[s] })).sort(
    (a, b) => a.meta.firstAttemptPassRate - b.meta.firstAttemptPassRate
  );
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "1.15rem 1.25rem",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
        Where candidates actually struggle
      </div>
      <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 12px" }}>
        Researched 2026-12-08 against ETS's own score-report data plus Education Week's
        first-attempt pass-rate aggregation — not guesswork.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            First-attempt pass rate, worst to best
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7 }}>
            {bySubtest.map(({ s, meta }) => (
              <li key={s}>
                <strong>{meta.name}</strong> ({meta.code}) — ~{Math.round(meta.firstAttemptPassRate * 100)}%
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 13, marginTop: 8, marginBottom: 0 }}>
            <strong>Science and Social Studies are the real bottleneck</strong> (~66% each), not Math
            — the subject most people assume is hardest. Don&apos;t under-practice them just because
            they feel less technical than math.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Real exam pacing (ETS question counts ÷ time)
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7 }}>
            {[...PRAXIS_SUBTEST_ORDER]
              .map((s) => ({ s, meta: PRAXIS_SUBTESTS[s] }))
              .sort((a, b) => a.meta.secPerQuestion - b.meta.secPerQuestion)
              .map(({ s, meta }) => (
                <li key={s}>
                  <strong>{meta.name}</strong> — {meta.secPerQuestion}s/question
                </li>
              ))}
          </ul>
          <p style={{ fontSize: 13, marginTop: 8, marginBottom: 0 }}>
            Social Studies gives you the least time per question of all four (60s vs. Reading/Math&apos;s
            82.5s) — likely a real contributor to its low pass rate. Practice it with the 60s timer
            pill above, not untimed.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Score variability (SEM)
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            Math has the widest score spread of any subtest (SEM 9.2, a 33-point average performance
            range) — test-takers&apos; Math scores swing the most from attempt to attempt. Reading is
            the most consistent (SEM 6.5, 20-point range). Source: ETS&apos;s own score-report PDF.
          </p>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Exam-day calculator (Math only)
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            An on-screen TI-30XS MultiView or TI-84 is provided for 7003 — your own calculator is NOT
            allowed. If you&apos;re used to a physical calculator, spend at least one practice session
            on ETS&apos;s on-screen version before test day so the interface isn&apos;t a surprise.
          </p>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 6 }}>
            Honest gap in the research
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            ETS does not publicly publish which specific topics within a subtest (e.g. fractions vs.
            geometry in Math, or life vs. physical science) drive the misses — that granularity isn&apos;t
            available anywhere, official or third-party. The best substitute is this app&apos;s own
            per-subtest readiness tracker above, plus the <strong>Difficulty</strong> filter below —
            use &quot;Hard&quot; mode on Science and Social Studies specifically, since those are the two
            subtests with the lowest first-attempt pass rate.
          </p>
        </div>
      </div>
    </div>
  );
}

function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{label}</span>
      <div style={{ display: "flex", gap: 6 }}>{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "0.35rem 0.7rem",
        borderRadius: 8,
        border: active ? "1px solid var(--accent)" : "1px solid var(--border)",
        background: active ? "var(--accent-light)" : "var(--surface)",
        color: active ? "var(--accent)" : "var(--muted)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}
