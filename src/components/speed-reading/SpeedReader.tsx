"use client";

// Speed-reading trainer. Two real techniques:
//  - RSVP (Rapid Serial Visual Presentation): flashes N words at a time in a fixed spot
//    so the eye never moves — the core mechanic behind Spritz-style speed readers.
//  - Pacer: shows the whole passage and sweeps a highlight through it at the target WPM,
//    training the eye to stop sub-vocalizing and backtracking.
// Every run ends in a comprehension check, and the best-WPM record only counts runs with
// solid comprehension (see progress.ts) — fast reading that drops understanding isn't the goal.

import { useState, useEffect, useRef, useMemo } from "react";
import { PASSAGES, passageById, wordCount, type Passage } from "@/lib/speed-reading/passages";
import { logRun, getBestWpm, getAverageWpm } from "@/lib/speed-reading/progress";

type Phase = "setup" | "reading" | "quiz" | "results";
type Mode = "rsvp" | "pacer";

const WPM_OPTIONS = [200, 300, 400, 500, 600, 800];
const CHUNK_OPTIONS = [1, 2, 3];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SpeedReader() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [passage, setPassage] = useState<Passage>(PASSAGES[0]);
  const [mode, setMode] = useState<Mode>("rsvp");
  const [wpm, setWpm] = useState(300);
  const [chunk, setChunk] = useState(1);

  const [wordIdx, setWordIdx] = useState(0);
  const [startMs, setStartMs] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [quizIdx, setQuizIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);

  const [best, setBest] = useState(0);
  const [avg, setAvg] = useState(0);
  const [finalWpm, setFinalWpm] = useState(0);
  const [savedComprehension, setSavedComprehension] = useState(0);
  // Gate any Math.random() work (option shuffle) behind mount so it never runs during
  // SSR/first render — otherwise server and client markup diverge → hydration mismatch.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setBest(getBestWpm());
    setAvg(getAverageWpm());
  }, []);

  const words = useMemo(() => passage.text.trim().split(/\s+/).filter(Boolean), [passage]);
  const chunks = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i < words.length; i += chunk) out.push(words.slice(i, i + chunk).join(" "));
    return out;
  }, [words, chunk]);

  // Shuffle each question's options once per quiz entry so the correct answer isn't always first.
  const shuffledQuiz = useMemo(
    () => passage.questions.map((q) => ({ ...q, options: mounted ? shuffle(q.options) : q.options })),
    [passage, mounted, phase === "quiz"] // eslint-disable-line react-hooks/exhaustive-deps
  );

  function startReading() {
    setWordIdx(0);
    setElapsedMs(0);
    setPhase("reading");
    const begin = Date.now();
    setStartMs(begin);
  }

  // Drive the RSVP/pacer advance via a self-correcting timer.
  useEffect(() => {
    if (phase !== "reading") return;
    const totalUnits = mode === "rsvp" ? chunks.length : words.length;
    const perUnitMs = (60000 / wpm) * (mode === "rsvp" ? chunk : 1);
    if (wordIdx >= totalUnits) {
      setElapsedMs(Date.now() - startMs);
      setPhase("quiz");
      return;
    }
    timerRef.current = setTimeout(() => setWordIdx((i) => i + 1), perUnitMs);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [phase, wordIdx, mode, chunks.length, words.length, wpm, chunk, startMs]);

  function stopEarly() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase("setup");
  }

  function pickAnswer(opt: string) {
    if (picked) return;
    setPicked(opt);
    if (opt === shuffledQuiz[quizIdx].answer) setCorrect((c) => c + 1);
  }

  function nextQuestion() {
    const finalCorrect = correct;
    if (quizIdx + 1 >= shuffledQuiz.length) {
      const comprehension = shuffledQuiz.length > 0 ? finalCorrect / shuffledQuiz.length : 1;
      const actualWpm = Math.round(wordCount(passage.text) / (elapsedMs / 60000));
      setFinalWpm(actualWpm);
      setSavedComprehension(comprehension);
      logRun({
        date: new Date().toISOString().split("T")[0],
        passageId: passage.id,
        wpm: actualWpm,
        comprehension,
      });
      setBest(getBestWpm());
      setAvg(getAverageWpm());
      setPhase("results");
    } else {
      setQuizIdx((i) => i + 1);
      setPicked(null);
    }
  }

  function reset() {
    setPhase("setup");
    setQuizIdx(0);
    setPicked(null);
    setCorrect(0);
  }

  // ---------- SETUP ----------
  if (phase === "setup") {
    return (
      <div className="max-w-lg mx-auto px-5 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "#e8e6f0" }}>Speed Reading</h1>
        <p className="text-sm mb-6" style={{ color: "#8087a0" }}>
          Train your eyes to read faster without losing comprehension. Every run ends with a quick check.
        </p>

        <div className="flex gap-3 mb-6">
          <div className="flex-1 rounded-xl p-4 text-center" style={{ background: "#1a1d2b", border: "1px solid #2a2d3d" }}>
            <p className="text-xl font-bold tabular-nums" style={{ color: "#8a9bd8" }}>{best || "—"}</p>
            <p className="text-xs mt-1" style={{ color: "#8087a0" }}>Best WPM</p>
          </div>
          <div className="flex-1 rounded-xl p-4 text-center" style={{ background: "#1a1d2b", border: "1px solid #2a2d3d" }}>
            <p className="text-xl font-bold tabular-nums" style={{ color: "#8a9bd8" }}>{avg || "—"}</p>
            <p className="text-xs mt-1" style={{ color: "#8087a0" }}>Average WPM</p>
          </div>
        </div>

        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8087a0" }}>Passage</label>
        <div className="space-y-2 mb-5">
          {PASSAGES.map((p) => (
            <button
              key={p.id}
              onClick={() => setPassage(p)}
              className="w-full text-left rounded-lg px-3 py-2.5 flex items-center justify-between"
              style={{
                background: passage.id === p.id ? "#2a2f45" : "#15172100",
                border: `1px solid ${passage.id === p.id ? "#5566aa" : "#2a2d3d"}`,
              }}
            >
              <span className="text-sm" style={{ color: "#e8e6f0" }}>{p.title}</span>
              <span className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#2a2d3d", color: "#8087a0" }}>
                {p.level} · {wordCount(p.text)}w
              </span>
            </button>
          ))}
        </div>

        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8087a0" }}>Mode</label>
        <div className="flex gap-2 mb-5">
          <button onClick={() => setMode("rsvp")} className="flex-1 rounded-lg py-2 text-sm font-medium"
            style={{ background: mode === "rsvp" ? "#5566aa" : "#1a1d2b", color: mode === "rsvp" ? "#fff" : "#8087a0", border: "1px solid #2a2d3d" }}>
            RSVP (flash words)
          </button>
          <button onClick={() => setMode("pacer")} className="flex-1 rounded-lg py-2 text-sm font-medium"
            style={{ background: mode === "pacer" ? "#5566aa" : "#1a1d2b", color: mode === "pacer" ? "#fff" : "#8087a0", border: "1px solid #2a2d3d" }}>
            Pacer (sweep)
          </button>
        </div>

        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8087a0" }}>Target speed (WPM)</label>
        <div className="flex gap-2 mb-5 flex-wrap">
          {WPM_OPTIONS.map((w) => (
            <button key={w} onClick={() => setWpm(w)} className="rounded-lg px-3 py-1.5 text-sm font-medium tabular-nums"
              style={{ background: wpm === w ? "#5566aa" : "#1a1d2b", color: wpm === w ? "#fff" : "#8087a0", border: "1px solid #2a2d3d" }}>
              {w}
            </button>
          ))}
        </div>

        {mode === "rsvp" && (
          <>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#8087a0" }}>Words per flash</label>
            <div className="flex gap-2 mb-6">
              {CHUNK_OPTIONS.map((c) => (
                <button key={c} onClick={() => setChunk(c)} className="rounded-lg px-4 py-1.5 text-sm font-medium tabular-nums"
                  style={{ background: chunk === c ? "#5566aa" : "#1a1d2b", color: chunk === c ? "#fff" : "#8087a0", border: "1px solid #2a2d3d" }}>
                  {c}
                </button>
              ))}
            </div>
          </>
        )}

        <button onClick={startReading} className="w-full rounded-xl py-3 font-bold" style={{ background: "#5566aa", color: "#fff" }}>
          Start Reading →
        </button>
      </div>
    );
  }

  // ---------- READING ----------
  if (phase === "reading") {
    if (mode === "rsvp") {
      return (
        <div className="max-w-2xl mx-auto px-5 py-8 flex flex-col items-center justify-center" style={{ minHeight: "60vh" }}>
          <div className="w-full rounded-2xl flex items-center justify-center mb-6" style={{ background: "#15171f", border: "1px solid #2a2d3d", height: 180 }}>
            <span className="text-4xl font-semibold" style={{ color: "#e8e6f0" }}>
              {chunks[Math.min(wordIdx, chunks.length - 1)]}
            </span>
          </div>
          <div className="w-full h-1 rounded-full overflow-hidden mb-4" style={{ background: "#2a2d3d" }}>
            <div className="h-full" style={{ width: `${(wordIdx / chunks.length) * 100}%`, background: "#5566aa", transition: "width 60ms linear" }} />
          </div>
          <button onClick={stopEarly} className="text-xs" style={{ color: "#8087a0" }}>Stop</button>
        </div>
      );
    }
    // pacer
    return (
      <div className="max-w-2xl mx-auto px-5 py-8">
        <p className="text-lg leading-relaxed" style={{ color: "#5a6078" }}>
          {words.map((w, i) => (
            <span key={i} style={i === Math.min(wordIdx, words.length - 1)
              ? { color: "#fff", background: "#5566aa", borderRadius: 3, padding: "0 2px" }
              : i < wordIdx ? { color: "#9aa0b8" } : undefined}>
              {w}{" "}
            </span>
          ))}
        </p>
        <div className="w-full h-1 rounded-full overflow-hidden mt-6 mb-4" style={{ background: "#2a2d3d" }}>
          <div className="h-full" style={{ width: `${(wordIdx / words.length) * 100}%`, background: "#5566aa", transition: "width 60ms linear" }} />
        </div>
        <button onClick={stopEarly} className="text-xs" style={{ color: "#8087a0" }}>Stop</button>
      </div>
    );
  }

  // ---------- QUIZ ----------
  if (phase === "quiz") {
    const q = shuffledQuiz[quizIdx];
    return (
      <div className="max-w-lg mx-auto px-5 py-8">
        <p className="text-xs mb-2" style={{ color: "#8087a0" }}>Comprehension · {quizIdx + 1} / {shuffledQuiz.length}</p>
        <h2 className="text-lg font-semibold mb-5" style={{ color: "#e8e6f0" }}>{q.question}</h2>
        <div className="space-y-2 mb-5">
          {q.options.map((opt) => {
            const isPicked = picked === opt;
            const isAnswer = picked !== null && opt === q.answer;
            const wrong = isPicked && !isAnswer;
            return (
              <button key={opt} onClick={() => pickAnswer(opt)} disabled={picked !== null}
                className="w-full text-left rounded-lg px-4 py-3 text-sm"
                style={{
                  background: isAnswer ? "#1e3a24" : wrong ? "#3a1e1e" : "#1a1d2b",
                  color: isAnswer ? "#8fe0a0" : wrong ? "#e08f8f" : "#e8e6f0",
                  border: `1px solid ${isAnswer ? "#3a6b45" : wrong ? "#6b3a3a" : "#2a2d3d"}`,
                  opacity: picked !== null && !isAnswer && !wrong ? 0.5 : 1,
                }}>
                {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <button onClick={nextQuestion} className="w-full rounded-xl py-3 font-bold" style={{ background: "#5566aa", color: "#fff" }}>
            {quizIdx + 1 >= shuffledQuiz.length ? "See results →" : "Next →"}
          </button>
        )}
      </div>
    );
  }

  // ---------- RESULTS ----------
  const comprehensionPct = Math.round(savedComprehension * 100);
  const isRecord = savedComprehension >= 0.7 && finalWpm >= best;
  return (
    <div className="max-w-lg mx-auto px-5 py-10 text-center">
      <p className="text-5xl font-bold tabular-nums mb-1" style={{ color: "#8a9bd8" }}>{finalWpm}</p>
      <p className="text-sm mb-6" style={{ color: "#8087a0" }}>words per minute</p>
      <div className="flex gap-3 mb-6">
        <div className="flex-1 rounded-xl p-4" style={{ background: "#1a1d2b", border: "1px solid #2a2d3d" }}>
          <p className="text-xl font-bold tabular-nums" style={{ color: comprehensionPct >= 70 ? "#8fe0a0" : "#e0b88f" }}>{comprehensionPct}%</p>
          <p className="text-xs mt-1" style={{ color: "#8087a0" }}>Comprehension</p>
        </div>
        <div className="flex-1 rounded-xl p-4" style={{ background: "#1a1d2b", border: "1px solid #2a2d3d" }}>
          <p className="text-xl font-bold tabular-nums" style={{ color: "#8a9bd8" }}>{best}</p>
          <p className="text-xs mt-1" style={{ color: "#8087a0" }}>Best WPM</p>
        </div>
      </div>
      {isRecord && <p className="text-sm font-semibold mb-4" style={{ color: "#8fe0a0" }}>🎉 New personal best!</p>}
      {savedComprehension < 0.7 && (
        <p className="text-xs mb-4" style={{ color: "#e0b88f" }}>
          Comprehension under 70% doesn&apos;t count toward your best — try the same speed again, or slow down one notch.
        </p>
      )}
      <button onClick={reset} className="w-full rounded-xl py-3 font-bold" style={{ background: "#5566aa", color: "#fff" }}>
        Read Again
      </button>
    </div>
  );
}
