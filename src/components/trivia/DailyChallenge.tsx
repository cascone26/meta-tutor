"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { TriviaQuestion, XP_BY_DIFFICULTY } from "@/lib/trivia-types";
import { TRIVIA_CATEGORIES } from "@/lib/trivia-categories";
import { shuffleArray } from "@/lib/trivia-questions";
import { syncTriviaSession, SessionBreakdownEntry } from "@/lib/trivia-sync";
import { TriviaPalette } from "./palettes";

const DAILY_SIZE = 5;

interface DailyData {
  date: string;
  questionIds: string[];
  completed: boolean;
  correct: number;
  results?: boolean[]; // per-question right/wrong, in order — for the shareable grid
}

// Membrane finding (2026-12-25, nytimes.com Mini/Connections): a copy-paste-safe
// colored-square result (no spoilers, just the pattern) is a proven organic-share
// mechanic for daily puzzles. Built from the real per-question results already
// tracked this session — nothing simulated.
function buildShareText(title: string, results: boolean[], correct: number): string {
  const squares = results.map((r) => (r ? "🟩" : "⬜")).join("");
  return `${title} — ${correct}/${results.length}\n${squares}`;
}

function pickDailyQuestions(pool: TriviaQuestion[], spreadAcrossCategories: boolean): TriviaQuestion[] {
  const today = new Date().toISOString().split("T")[0];

  let seed = 0;
  for (let i = 0; i < today.length; i++) seed = (seed << 5) - seed + today.charCodeAt(i);
  seed = Math.abs(seed);

  const remaining = [...pool];
  const selected: TriviaQuestion[] = [];
  const usedCategories = new Set<string>();

  for (let i = 0; i < DAILY_SIZE && remaining.length > 0; i++) {
    const availablePool = spreadAcrossCategories ? remaining.filter((q) => !usedCategories.has(q.category)) : remaining;
    const pickFrom = availablePool.length >= DAILY_SIZE - i ? availablePool : remaining;

    const idx = (seed + i * 7919) % pickFrom.length;
    const q = pickFrom[idx];
    selected.push(q);
    usedCategories.add(q.category);
    remaining.splice(remaining.indexOf(q), 1);
  }

  return selected;
}

export interface DailyChallengeProps {
  palette: TriviaPalette;
  title: string;
  homeHref: string;
  playHref: string;
  /** The question pool this pack's daily 5 is drawn from. */
  pool: TriviaQuestion[];
  /** localStorage key — must be unique per pack so completing one doesn't mark another done. */
  storageKey: string;
  /** Spread the 5 picks across distinct categories (General pack). Harry Potter has one category, so false. */
  spreadAcrossCategories?: boolean;
}

export default function DailyChallenge({
  palette,
  title,
  homeHref,
  playHref,
  pool,
  storageKey,
  spreadAcrossCategories = true,
}: DailyChallengeProps) {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [phase, setPhase] = useState<"loading" | "playing" | "done" | "already">("loading");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionBreakdown, setSessionBreakdown] = useState<Record<string, { answered: number; correct: number }>>({});
  const [sessionXP, setSessionXP] = useState(0);
  const [sessionResults, setSessionResults] = useState<boolean[]>([]);
  const [copied, setCopied] = useState(false);
  const syncedRef = useRef(false);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    try {
      const raw = localStorage.getItem(storageKey);
      const history: DailyData[] = raw ? JSON.parse(raw) : [];
      const todayData = history.find((d) => d.date === today);
      if (todayData?.completed) {
        setPhase("already");
        setSessionCorrect(todayData.correct);
        setSessionResults(todayData.results ?? []);
        return;
      }
    } catch {}

    // Every bank stores the correct answer as options[0] — shuffle per-question so it isn't
    // always the first button on screen.
    setQuestions(pickDailyQuestions(pool, spreadAcrossCategories).map((q) => ({ ...q, options: shuffleArray(q.options) })));
    setPhase("playing");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAnswer(option: string) {
    if (selectedOption) return;
    setSelectedOption(option);
  }

  function handleNext() {
    if (!selectedOption) return;

    const q = questions[currentIndex];
    const correct = selectedOption === q.answer;
    const newCorrect = sessionCorrect + (correct ? 1 : 0);
    const newResults = [...sessionResults, correct];
    setSessionResults(newResults);
    const xp = XP_BY_DIFFICULTY[q.difficulty];
    setSessionXP((prev) => prev + (correct ? xp.correct : xp.wrong));
    setSessionBreakdown((prev) => {
      const existing = prev[q.category] || { answered: 0, correct: 0 };
      return {
        ...prev,
        [q.category]: { answered: existing.answered + 1, correct: existing.correct + (correct ? 1 : 0) },
      };
    });

    if (currentIndex + 1 >= questions.length) {
      const today = new Date().toISOString().split("T")[0];
      try {
        const raw = localStorage.getItem(storageKey);
        const history: DailyData[] = raw ? JSON.parse(raw) : [];
        history.push({
          date: today,
          questionIds: questions.map((q) => q.id),
          completed: true,
          correct: newCorrect,
          results: newResults,
        });
        if (history.length > 30) history.splice(0, history.length - 30);
        localStorage.setItem(storageKey, JSON.stringify(history));
      } catch {}

      setSessionCorrect(newCorrect);
      setPhase("done");
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setSessionCorrect(newCorrect);
    }
  }

  useEffect(() => {
    if (phase !== "done" || syncedRef.current) return;
    syncedRef.current = true;
    const breakdown: SessionBreakdownEntry[] = Object.entries(sessionBreakdown).map(([category, v]) => ({
      category,
      ...v,
    }));
    syncTriviaSession({ quizType: "daily", breakdown, xpEarned: sessionXP });
  }, [phase, sessionBreakdown, sessionXP]);

  if (phase === "loading") {
    return <div className={`min-h-screen ${palette.pageBg} ${palette.font || ""}`} />;
  }

  if (phase === "already" || phase === "done") {
    const isAlready = phase === "already";
    const accuracy = Math.round((sessionCorrect / DAILY_SIZE) * 100);
    return (
      <div className={`min-h-screen flex flex-col justify-center ${palette.pageBg} ${palette.font || ""}`}>
        <div className="text-center space-y-4 px-6">
          <p className="text-4xl">✓</p>
          <h1 className={`text-xl font-bold ${palette.heading}`}>
            {isAlready ? "Daily Challenge Complete" : "Daily 5 Complete"}
          </h1>
          <p className="text-3xl font-bold">{sessionCorrect}/5</p>
          {!isAlready && <p className={`text-sm ${palette.mutedText}`}>{accuracy}% Accuracy</p>}
          {sessionResults.length > 0 && (
            <div className="flex flex-col items-center gap-2">
              <p className="text-2xl tracking-widest" aria-hidden>
                {sessionResults.map((r) => (r ? "🟩" : "⬜")).join("")}
              </p>
              <button
                onClick={() => {
                  navigator.clipboard
                    .writeText(buildShareText(title, sessionResults, sessionCorrect))
                    .then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    })
                    .catch(() => {});
                }}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold ${palette.secondaryBtn}`}
              >
                {copied ? "Copied!" : "Copy Result"}
              </button>
            </div>
          )}
          <p className={`text-xs ${palette.mutedText}`}>Come back tomorrow for a new challenge!</p>
          <div className="flex gap-3 justify-center pt-2">
            <Link href={playHref} className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}>
              {isAlready ? "Practice More" : "Play More"}
            </Link>
            <Link href={homeHref} className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}>
              {title}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "playing" && currentIndex < questions.length) {
    const q = questions[currentIndex];
    const catInfo = TRIVIA_CATEGORIES[q.category];

    return (
      <div className={`min-h-screen flex flex-col ${palette.pageBg} ${palette.font || ""}`}>
        <div className={`h-1 w-full overflow-hidden ${palette.progressTrack}`}>
          <div
            className={`h-full transition-all ${palette.progressFill}`}
            style={{ width: `${((currentIndex + 1) / DAILY_SIZE) * 100}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 py-10">
          <div className="max-w-2xl mx-auto w-full">
            <div className="mb-8">
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: catInfo.color }}>
                Daily 5 — {catInfo.icon} {catInfo.label}
              </div>
              <h2 className="text-2xl font-semibold mb-2 leading-snug">{q.question}</h2>
              <div className={`text-sm ${palette.mutedText}`}>{currentIndex + 1} of {DAILY_SIZE}</div>
            </div>

            <div className="space-y-3 mb-8">
              {q.options.map((option) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === q.answer;
                const showResult = selectedOption !== null;

                let cls = `${palette.optionBg} ${palette.optionBorder}`;
                if (showResult) {
                  if (isCorrect) cls = `${palette.optionCorrectBg} border ${palette.optionCorrectBorder}`;
                  else if (isSelected && !isCorrect) cls = `${palette.optionWrongBg} border ${palette.optionWrongBorder}`;
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedOption !== null}
                    className={`w-full p-4 rounded-xl text-left transition-all font-medium disabled:cursor-default ${cls}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className={`rounded-xl p-4 mb-6 ${palette.cardBg} ${palette.cardBorder}`}>
                <p className={`text-sm ${palette.mutedText}`}>{q.explanation}</p>
              </div>
            )}

            {selectedOption && (
              <button
                onClick={handleNext}
                className={`w-full py-3 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}
              >
                Next {currentIndex + 1 === DAILY_SIZE ? "→ Results" : "→"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
