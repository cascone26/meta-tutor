"use client";

// Chessable-style opening drill (membrane finding 2026-12-25). You're given an opening
// by name and drill its mainline on the board, playing your side's moves while the
// opponent's replies auto-play. Spaced-repetition scheduled (chess-openings-srs.ts).
// Reuses the app's existing chess.js + react-chessboard + OPENINGS data — no new deps.

import { useState, useEffect, useRef, useCallback } from "react";
import { Chess, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import Link from "next/link";
import { type Opening } from "@/lib/chess-openings";
import { dueOpenings, learnerColorFor, gradeOpening, srsStats } from "@/lib/chess-openings-srs";

const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

type Phase = "loading" | "drilling" | "done";

function pickNext(pool: Opening[]): Opening {
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function OpeningTrainer() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [opening, setOpening] = useState<Opening | null>(null);
  const gameRef = useRef(new Chess());
  const [fen, setFen] = useState(START_FEN);
  const [ply, setPly] = useState(0); // index into opening.moves the learner must play next
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [complete, setComplete] = useState(false);
  const [stats, setStats] = useState({ total: 0, due: 0, mastered: 0 });
  const [selected, setSelected] = useState<string | null>(null);
  const learnerColor = opening ? learnerColorFor(opening) : "white";

  // Begin a drill for a given opening: reset board, and if the learner is Black,
  // auto-play White's first move so it's immediately the learner's turn.
  const beginOpening = useCallback((o: Opening) => {
    const g = new Chess();
    gameRef.current = g;
    const color = learnerColorFor(o);
    let startPly = 0;
    if (color === "black") {
      g.move(o.moves[0]); // white's first move auto-plays
      startPly = 1;
    }
    setOpening(o);
    setPly(startPly);
    setMistakes(0);
    setComplete(false);
    setFeedback(null);
    setSelected(null);
    setFen(g.fen());
    setPhase("drilling");
  }, []);

  useEffect(() => {
    const due = dueOpenings();
    setStats(srsStats());
    if (due.length === 0) { setPhase("done"); return; }
    beginOpening(pickNext(due));
  }, [beginOpening]);

  const finish = useCallback((hadMistake: boolean) => {
    if (opening) gradeOpening(opening.name, !hadMistake);
    setComplete(true);
    setStats(srsStats());
  }, [opening]);

  // Core: verify a learner move matches the opening's expected SAN at this ply, apply it,
  // auto-play the opponent's reply, and finish when the line is done. Shared by both
  // drag (onPieceDrop) and click-to-move (onSquareClick).
  const attemptLearnerMove = useCallback(
    (from: string, to: string): boolean => {
      if (!opening || complete) return false;
      const g = gameRef.current;
      const expectedSan = opening.moves[ply];
      const probe = new Chess(g.fen());
      let made;
      try {
        made = probe.move({ from: from as Square, to: to as Square, promotion: "q" });
      } catch {
        return false; // illegal move — board rejects it
      }
      if (!made) return false;

      if (made.san !== expectedSan) {
        setMistakes((m) => m + 1);
        setFeedback(`Not the mainline — the ${opening.name} plays ${expectedSan} here. Try again.`);
        return false; // snap back
      }

      g.move(expectedSan);
      let nextPly = ply + 1;
      setFeedback(null);
      if (nextPly < opening.moves.length) {
        g.move(opening.moves[nextPly]); // opponent's reply auto-plays
        nextPly += 1;
      }
      setFen(g.fen());
      setPly(nextPly);
      if (nextPly >= opening.moves.length) finish(mistakes > 0);
      return true;
    },
    [opening, ply, complete, mistakes, finish]
  );

  const onPieceDrop = useCallback(
    ({ sourceSquare, targetSquare }: { sourceSquare: string; targetSquare: string | null }): boolean => {
      setSelected(null);
      if (!targetSquare) return false;
      return attemptLearnerMove(sourceSquare, targetSquare);
    },
    [attemptLearnerMove]
  );

  const onSquareClick = useCallback(
    ({ square }: { square: string }) => {
      if (complete) return;
      const g = gameRef.current;
      if (selected === null) {
        // Only select a square that has one of the learner's own pieces on it.
        const piece = g.get(square as Square);
        if (piece && piece.color === (learnerColor === "white" ? "w" : "b")) setSelected(square);
        return;
      }
      if (square === selected) { setSelected(null); return; }
      const ok = attemptLearnerMove(selected, square);
      // If the click wasn't a legal/own move target, allow re-selecting a different own piece.
      if (!ok) {
        const piece = g.get(square as Square);
        setSelected(piece && piece.color === (learnerColor === "white" ? "w" : "b") ? square : null);
      } else {
        setSelected(null);
      }
    },
    [selected, complete, learnerColor, attemptLearnerMove]
  );

  function nextDrill() {
    const due = dueOpenings();
    if (due.length === 0) { setStats(srsStats()); setPhase("done"); return; }
    beginOpening(pickNext(due));
  }

  if (phase === "loading") {
    return <div className="max-w-md mx-auto px-5 py-10 text-center" style={{ color: "#6f8a79" }}>Loading openings…</div>;
  }

  if (phase === "done") {
    return (
      <div className="max-w-md mx-auto px-5 py-12 text-center">
        <p className="text-4xl mb-3">♟️</p>
        <h1 className="text-xl font-semibold mb-2" style={{ color: "#e8f0ea" }}>All caught up!</h1>
        <p className="text-sm mb-6" style={{ color: "#8fae9a" }}>
          No openings are due for review right now. You&apos;ve mastered {stats.mastered} of {stats.total}. Come back tomorrow for the next batch.
        </p>
        <Link href="/chess" className="inline-block px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "#2d5a3f", color: "#e8f0ea" }}>
          ← Back to Chess
        </Link>
      </div>
    );
  }

  const movesPlayed = Math.ceil(ply / 1);
  const totalMoves = opening?.moves.length ?? 0;

  return (
    <div className="max-w-md mx-auto px-5 py-6">
      <div className="flex items-center justify-between mb-3">
        <Link href="/chess" className="text-xs" style={{ color: "#6fae82" }}>← Chess</Link>
        <span className="text-xs" style={{ color: "#6f8a79" }}>{stats.due} due · {stats.mastered}/{stats.total} mastered</span>
      </div>

      <div className="rounded-xl p-3 mb-3 text-center" style={{ background: "#182620", border: "1px solid #24382c" }}>
        <p className="text-sm font-semibold" style={{ color: "#e8f0ea" }}>{opening?.name}</p>
        <p className="text-xs mt-0.5" style={{ color: "#8fae9a" }}>
          Play the mainline as <strong>{learnerColor === "white" ? "White" : "Black"}</strong> · move {Math.min(movesPlayed + 1, totalMoves)} of {totalMoves}
        </p>
      </div>

      <Chessboard
        options={{
          position: fen,
          onPieceDrop,
          onSquareClick,
          boardOrientation: learnerColor,
          allowDragging: !complete,
          darkSquareStyle: { backgroundColor: "#4a6b55" },
          lightSquareStyle: { backgroundColor: "#cfe0d4" },
          squareStyles: selected ? { [selected]: { background: "rgba(111,174,130,0.45)" } } : {},
        }}
      />

      <div className="mt-3 min-h-[44px] text-center">
        {complete ? (
          <div>
            <p className="text-sm font-semibold mb-2" style={{ color: mistakes === 0 ? "#8fe0a0" : "#e0c07a" }}>
              {mistakes === 0 ? "✓ Perfect — full mainline, no mistakes." : `Line complete — ${mistakes} mistake${mistakes === 1 ? "" : "s"}. It'll come back sooner.`}
            </p>
            <button onClick={nextDrill} className="px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "#2d5a3f", color: "#e8f0ea" }}>
              Next opening →
            </button>
          </div>
        ) : feedback ? (
          <p className="text-sm" style={{ color: "#d88a8a" }}>{feedback}</p>
        ) : (
          <p className="text-sm" style={{ color: "#8fae9a" }}>Your move.</p>
        )}
      </div>
    </div>
  );
}
