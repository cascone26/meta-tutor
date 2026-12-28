"use client";

import { useState, useEffect, useCallback, useRef, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  TriviaQuestion,
  XP_BY_DIFFICULTY,
  QUIZ_SIZES,
  TIMER_OPTIONS,
} from "@/lib/trivia-types";
import { TRIVIA_CATEGORIES } from "@/lib/trivia-categories";
import { getRandomQuestions, getCategoryCounts, shuffleArray } from "@/lib/trivia-questions";
import { syncTriviaSession, SessionBreakdownEntry } from "@/lib/trivia-sync";
import { TriviaPalette } from "./palettes";

export interface QuizRunnerProps {
  palette: TriviaPalette;
  title: string;
  homeHref: string;
  /** Fixed to a single category (e.g. "harry-potter") — ignores the ?category= query param. */
  lockedCategory?: string;
  /** Categories to leave out of the pool when the resolved category is "all". */
  excludeCategoriesForAll?: string[];
}

function RunnerContent({ palette, title, homeHref, lockedCategory, excludeCategoriesForAll = [] }: QuizRunnerProps) {
  const searchParams = useSearchParams();
  const category = lockedCategory || searchParams.get("category") || "all";

  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [phase, setPhase] = useState<"setup" | "playing" | "results">("setup");
  const [quizSize, setQuizSize] = useState(10);
  const [timerSeconds, setTimerSeconds] = useState(0);
  // Computed synchronously from the static question bank (deterministic — no Date/random,
  // so it's hydration-safe and the count is correct from first paint instead of flashing
  // 0 while a useEffect populates it).
  const categoryCounts = useMemo(
    () => getCategoryCounts(excludeCategoriesForAll),
    [excludeCategoriesForAll]
  );
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [sessionBreakdown, setSessionBreakdown] = useState<Record<string, { answered: number; correct: number }>>({});
  // Per-question correctness in play order — drives the results share-grid (NYT
  // Games colored-square finding). Separate from sessionBreakdown, which is keyed
  // by category and loses the sequence.
  const [questionResults, setQuestionResults] = useState<boolean[]>([]);
  const [copied, setCopied] = useState(false);
  const syncedRef = useRef(false);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startQuiz = useCallback(() => {
    const qs = getRandomQuestions(quizSize, category, [], category === "all" ? excludeCategoriesForAll : []);
    // Every bank stores the correct answer as options[0] — shuffle per-question so it isn't
    // always the first button on screen.
    setQuestions(qs.map((q) => ({ ...q, options: shuffleArray(q.options) })));
    setCurrentIndex(0);
    setSessionCorrect(0);
    setSessionXP(0);
    setSessionBreakdown({});
    setQuestionResults([]);
    setCopied(false);
    setSelectedOption(null);
    setRevealed(false);
    setPhase("playing");
    syncedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizSize, category]);

  // Membrane finding (2026-12-25, kahoot.com): a deliberate ~700ms pause between
  // picking an answer and seeing whether it was right is most of what makes
  // Kahoot's reveal moment feel dramatic rather than instant/flat — the pause
  // itself, not multiplayer or scoring, is the mechanic.
  function handleAnswer(option: string) {
    if (selectedOption) return;
    setSelectedOption(option);
    setRevealed(false);
    revealTimerRef.current = setTimeout(() => setRevealed(true), 700);
  }

  useEffect(() => {
    return () => { if (revealTimerRef.current) clearTimeout(revealTimerRef.current); };
  }, []);

  function handleNext() {
    if (!selectedOption || currentIndex >= questions.length) return;

    const q = questions[currentIndex];
    const correct = selectedOption === q.answer;
    const xp = XP_BY_DIFFICULTY[q.difficulty];

    setSessionXP((prev) => prev + (correct ? xp.correct : xp.wrong));
    if (correct) setSessionCorrect((prev) => prev + 1);
    setQuestionResults((prev) => [...prev, correct]);
    setSessionBreakdown((prev) => {
      const existing = prev[q.category] || { answered: 0, correct: 0 };
      return {
        ...prev,
        [q.category]: { answered: existing.answered + 1, correct: existing.correct + (correct ? 1 : 0) },
      };
    });

    if (currentIndex + 1 >= questions.length) {
      setPhase("results");
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setRevealed(false);
    }
  }

  useEffect(() => {
    if (phase !== "results" || syncedRef.current) return;
    syncedRef.current = true;
    const breakdown: SessionBreakdownEntry[] = Object.entries(sessionBreakdown).map(([category, v]) => ({
      category,
      ...v,
    }));
    syncTriviaSession({ quizType: "quiz", breakdown, xpEarned: sessionXP });
  }, [phase, sessionBreakdown, sessionXP]);

  // Show the real category label whenever one is resolved — whether locked by the
  // pack or passed via ?category= (e.g. from the hub's "Explore by category" chips) —
  // not only when lockedCategory is set.
  const catLabel = category !== "all" ? TRIVIA_CATEGORIES[category as keyof typeof TRIVIA_CATEGORIES] : null;

  if (phase === "setup") {
    return (
      <div className={`min-h-screen ${palette.pageBg} ${palette.font || ""}`}>
        <div className="max-w-xl mx-auto px-6 pt-10 pb-16 space-y-6">
          <Link href={homeHref} className={`inline-block text-xs ${palette.mutedText} hover:opacity-80 transition-opacity`}>
            ← {title}
          </Link>

          <div className="text-center space-y-2">
            {catLabel && <div className="text-3xl">{catLabel.icon}</div>}
            <h1 className={`text-3xl font-semibold ${palette.heading}`}>Choose Mode</h1>
            <p className={`text-sm ${palette.mutedText}`}>
              {catLabel ? catLabel.label : "Mixed categories"}
            </p>
          </div>

          <div className={`rounded-2xl p-5 ${palette.cardBg} ${palette.cardBorder}`}>
            <span className={`text-xs uppercase tracking-widest ${palette.mutedText}`}>Questions</span>
            <div className="flex gap-2 mt-3">
              {QUIZ_SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => setQuizSize(size)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    quizSize === size ? palette.chipActiveBg : palette.chipInactiveBorder
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-2xl p-5 ${palette.cardBg} ${palette.cardBorder}`}>
            <span className={`text-xs uppercase tracking-widest ${palette.mutedText}`}>Timer</span>
            <div className="flex gap-2 mt-3">
              {TIMER_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTimerSeconds(t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    timerSeconds === t ? palette.chipActiveBg : palette.chipInactiveBorder
                  }`}
                >
                  {t === 0 ? "Off" : `${t}s`}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={startQuiz}
            className={`w-full rounded-2xl p-6 text-left font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-lg block">Start Quiz</span>
                <span className="text-sm opacity-70 block mt-1">
                  {quizSize} questions{timerSeconds > 0 ? ` — ${timerSeconds}s timer` : ""}
                </span>
              </div>
              <span className="text-xs opacity-70">{categoryCounts[category]?.total || 0} total</span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (phase === "playing" && currentIndex < questions.length) {
    const q = questions[currentIndex];
    const qCatInfo = TRIVIA_CATEGORIES[q.category];

    return (
      <div className={`min-h-screen flex flex-col ${palette.pageBg} ${palette.font || ""}`}>
        <div className={`h-1 w-full overflow-hidden ${palette.progressTrack}`}>
          <div
            className={`h-full transition-all ${palette.progressFill}`}
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 py-10">
          <div className="max-w-2xl mx-auto w-full">
            <div className="mb-8">
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: qCatInfo.color }}>
                {qCatInfo.icon} {qCatInfo.label} — {q.difficulty}
              </div>
              <h2 className="text-2xl font-semibold mb-2 leading-snug">{q.question}</h2>
              <div className={`text-sm ${palette.mutedText}`}>
                {currentIndex + 1} of {questions.length}
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {q.options.map((option) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === q.answer;
                const pending = selectedOption !== null && !revealed;
                const showResult = selectedOption !== null && revealed;

                let cls = `${palette.optionBg} ${palette.optionBorder}`;
                if (pending && isSelected) {
                  cls = `${palette.optionBg} ${palette.optionBorder} ring-2 ring-offset-0 opacity-90`;
                } else if (showResult) {
                  if (isCorrect) cls = `${palette.optionCorrectBg} border ${palette.optionCorrectBorder}`;
                  else if (isSelected && !isCorrect) cls = `${palette.optionWrongBg} border ${palette.optionWrongBorder}`;
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedOption !== null}
                    className={`w-full p-4 rounded-xl text-left transition-all font-medium disabled:cursor-default ${cls}`}
                    style={showResult && isCorrect ? { animation: "correctPop 0.4s ease-out" } : undefined}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {revealed && (
              <p
                className="text-sm font-semibold mb-3"
                style={{ color: selectedOption === q.answer ? "#4ade80" : "#f87171" }}
              >
                {selectedOption === q.answer ? "✓ Correct!" : "Not quite"}
              </p>
            )}

            {revealed && (
              <div className={`rounded-xl p-4 mb-6 ${palette.cardBg} ${palette.cardBorder}`}>
                <p className={`text-sm ${palette.mutedText}`}>{q.explanation}</p>
              </div>
            )}

            {revealed && (
              <button
                onClick={handleNext}
                className={`w-full py-3 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}
              >
                Next {currentIndex + 1 === questions.length ? "→ Results" : "→"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "results") {
    const accuracy = Math.round((sessionCorrect / questions.length) * 100);
    const perfect = sessionCorrect === questions.length && questions.length > 0;
    const headline = perfect
      ? "Perfect — flawless run! 🎉"
      : accuracy >= 80
        ? "Sharp work."
        : accuracy >= 50
          ? "Solid — keep going."
          : "Every miss is a question you'll own next time.";

    const shareText = `${title} — ${sessionCorrect}/${questions.length}\n${questionResults
      .map((r) => (r ? "🟩" : "🟥"))
      .join("")}`;

    const copyResult = () => {
      try {
        navigator.clipboard?.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } catch {
        /* clipboard unavailable — no-op */
      }
    };

    return (
      <div className={`min-h-screen flex flex-col justify-center ${palette.pageBg} ${palette.font || ""}`}>
        <div className="max-w-xl mx-auto w-full px-6 text-center space-y-6">
          <div style={perfect ? { animation: "correctPop 0.5s ease-out" } : undefined}>
            <div className={`text-5xl font-bold mb-2 ${palette.heading}`}>
              {sessionCorrect}/{questions.length}
            </div>
            <div className={`text-sm ${palette.mutedText}`}>{accuracy}% Correct</div>
          </div>

          {/* Per-question result grid — colored dots in play order (NYT share aesthetic) */}
          {questionResults.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5">
              {questionResults.map((r, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-[4px]"
                  style={{ background: r ? "#34d399" : "#f87171", opacity: r ? 1 : 0.85 }}
                  title={r ? "Correct" : "Missed"}
                />
              ))}
            </div>
          )}

          <p className={`text-sm font-medium ${palette.heading}`}>{headline}</p>

          <div className={`rounded-2xl p-5 ${palette.cardBg} ${palette.cardBorder}`}>
            <div className={`text-3xl font-bold ${palette.heading}`}>+{sessionXP} XP</div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setPhase("setup")}
              className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}
            >
              Play Again
            </button>
            <button
              onClick={copyResult}
              className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}
            >
              {copied ? "Copied ✓" : "Share"}
            </button>
            <Link
              href={homeHref}
              className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function QuizRunner(props: QuizRunnerProps) {
  return (
    <Suspense fallback={<div className={`min-h-screen ${props.palette.pageBg}`} />}>
      <RunnerContent {...props} />
    </Suspense>
  );
}
