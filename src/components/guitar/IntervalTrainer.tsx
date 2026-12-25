"use client";

// Membrane finding (2026-12-25, musictheory.net/teoria.com): the ear-training drill
// loop — play a short interval, identify it, instant feedback, next — is what lets
// a learner rack up 100+ reps in a session. New "Music Theory" mode for Guitar,
// reusing playNoteSequence over the existing reference-tone oscillator rather than
// any mic/pitch-detection pipeline (this is pure audio OUTPUT, no microphone needed).

import { useState, useRef } from "react";
import { midiToFrequency } from "@/lib/guitar/notes";
import { playNoteSequence } from "@/lib/guitar/reference-tone";
import { logPracticeResult } from "@/lib/guitar/progress";
import HelpTip from "./HelpTip";

type Interval = { name: string; short: string; semitones: number };

const ALL_INTERVALS: Interval[] = [
  { name: "Minor 2nd", short: "m2", semitones: 1 },
  { name: "Major 2nd", short: "M2", semitones: 2 },
  { name: "Minor 3rd", short: "m3", semitones: 3 },
  { name: "Major 3rd", short: "M3", semitones: 4 },
  { name: "Perfect 4th", short: "P4", semitones: 5 },
  { name: "Tritone", short: "TT", semitones: 6 },
  { name: "Perfect 5th", short: "P5", semitones: 7 },
  { name: "Minor 6th", short: "m6", semitones: 8 },
  { name: "Major 6th", short: "M6", semitones: 9 },
  { name: "Minor 7th", short: "m7", semitones: 10 },
  { name: "Major 7th", short: "M7", semitones: 11 },
  { name: "Octave", short: "P8", semitones: 12 },
];

const COMMON_SEMITONES = new Set([3, 4, 5, 7, 12]); // m3, M3, P4, P5, octave
const COMMON_INTERVALS = ALL_INTERVALS.filter((iv) => COMMON_SEMITONES.has(iv.semitones));

const ROOT_MIDI_MIN = 55; // G3
const ROOT_MIDI_MAX = 67; // G4
const ADVANCE_DELAY_MS = 1100;

function randomRootMidi(): number {
  return ROOT_MIDI_MIN + Math.floor(Math.random() * (ROOT_MIDI_MAX - ROOT_MIDI_MIN + 1));
}

function randomInterval(pool: Interval[], avoid: Interval | null): Interval {
  let iv = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1) while (iv === avoid) iv = pool[Math.floor(Math.random() * pool.length)];
  return iv;
}

export default function IntervalTrainer() {
  const [commonOnly, setCommonOnly] = useState(true);
  const pool = commonOnly ? COMMON_INTERVALS : ALL_INTERVALS;
  const [rootMidi, setRootMidi] = useState(() => randomRootMidi());
  const [target, setTarget] = useState<Interval>(() => randomInterval(pool, null));
  const [picked, setPicked] = useState<Interval | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [started, setStarted] = useState(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function play(root: number, iv: Interval) {
    playNoteSequence([midiToFrequency(root), midiToFrequency(root + iv.semitones)]);
  }

  function start() {
    setStarted(true);
    const root = randomRootMidi();
    const iv = randomInterval(pool, null);
    setRootMidi(root);
    setTarget(iv);
    setPicked(null);
    setTimeout(() => play(root, iv), 300);
  }

  function replay() {
    play(rootMidi, target);
  }

  function nextQuestion() {
    const root = randomRootMidi();
    const iv = randomInterval(pool, target);
    setRootMidi(root);
    setTarget(iv);
    setPicked(null);
    setTimeout(() => play(root, iv), 300);
  }

  function choose(iv: Interval) {
    if (picked) return;
    setPicked(iv);
    setAttempts((a) => a + 1);
    if (iv.semitones === target.semitones) setCorrectCount((c) => c + 1);
    advanceTimerRef.current = setTimeout(nextQuestion, ADVANCE_DELAY_MS);
  }

  function stop() {
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    if (attempts > 0) logPracticeResult("interval-trainer", correctCount, attempts);
    setStarted(false);
    setPicked(null);
  }

  return (
    <div className="max-w-sm mx-auto px-5 py-6 text-center">
      {!started ? (
        <>
          <div className="flex justify-center items-center gap-2 mb-4">
            <button
              onClick={() => setCommonOnly(true)}
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{ background: commonOnly ? "var(--g-accent)" : "var(--g-surface)", color: commonOnly ? "#fff" : "var(--g-text)", border: "1px solid var(--g-border)" }}
            >
              Common intervals
            </button>
            <button
              onClick={() => setCommonOnly(false)}
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{ background: !commonOnly ? "var(--g-accent)" : "var(--g-surface)", color: !commonOnly ? "#fff" : "var(--g-text)", border: "1px solid var(--g-border)" }}
            >
              All 12 intervals
            </button>
            <HelpTip text="Common = minor 3rd, major 3rd, perfect 4th, perfect 5th, and octave — the easiest to tell apart, good for starting out. All 12 includes every interval up to an octave, including the trickier ones like minor 2nd vs major 2nd." />
          </div>
          <p className="text-sm mb-4" style={{ color: "var(--g-muted)" }}>
            Two notes play, one after another. Name the interval between them.
          </p>
          <button onClick={start} className="g-btn">Start Ear Training</button>
        </>
      ) : (
        <div>
          <p className="text-xs mb-2" style={{ color: "var(--g-muted)" }}>What interval is this?</p>
          <div className="g-card p-6 mb-4">
            <button onClick={replay} className="g-btn-ghost mb-4">🔊 Replay</button>
            <div className="grid grid-cols-3 gap-2">
              {pool.map((iv) => {
                const isPicked = picked?.short === iv.short;
                const isTarget = picked !== null && iv.short === target.short;
                const wrongPick = isPicked && !isTarget;
                return (
                  <button
                    key={iv.short}
                    onClick={() => choose(iv)}
                    disabled={picked !== null}
                    className="rounded-lg py-2 text-xs font-semibold transition-colors"
                    style={{
                      background: isTarget ? "var(--g-success)" : wrongPick ? "var(--g-danger)" : "var(--g-surface)",
                      color: isTarget || wrongPick ? "#fff" : "var(--g-text)",
                      border: "1px solid var(--g-border)",
                      opacity: picked !== null && !isTarget && !wrongPick ? 0.5 : 1,
                    }}
                  >
                    {iv.name}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-sm mb-4" style={{ color: "var(--g-text)" }}>Score: {correctCount} / {attempts}</p>
          <button onClick={stop} className="g-btn-ghost">Stop</button>
        </div>
      )}
    </div>
  );
}
