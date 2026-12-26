// Spaced-repetition scheduling for opening drills (Chessable-style, membrane finding
// 2026-12-25). Leitner boxes over the existing OPENINGS dataset — localStorage only,
// same lightweight approach as the other subject trackers. "Learner color" is inferred
// from the opening name: a "...Defense/Defence" is drilled from Black's side, everything
// else from White's.
import { OPENINGS, type Opening } from "./chess-openings";

const KEY = "chess-openings-srs";
const INTERVALS_DAYS = [0, 1, 3, 7, 16, 35];
const MAX_BOX = INTERVALS_DAYS.length - 1;

// Only drill openings with a real line to learn (>= 3 plies). Named mainlines, not
// one-move tags like "English Opening" alone.
export const DRILLABLE_OPENINGS: Opening[] = OPENINGS.filter((o) => o.moves.length >= 3);

export function learnerColorFor(o: Opening): "white" | "black" {
  return /defen[cs]e/i.test(o.name) ? "black" : "white";
}

interface CardState { box: number; due: string; reviews: number; }
type SrsStore = Record<string, CardState>;

function today(): string { return new Date().toISOString().split("T")[0]; }
function daysBetween(a: string, b: string): number {
  return Math.round((new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) / 86400000);
}

function load(): SrsStore {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function save(s: SrsStore) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(s));
}

export function dueOpenings(): Opening[] {
  const store = load();
  const t = today();
  // New (never seen) openings are always due; seen ones are due when their interval elapses.
  return DRILLABLE_OPENINGS.filter((o) => {
    const c = store[o.name];
    return !c || daysBetween(c.due, t) >= 0;
  });
}

export function gradeOpening(name: string, correct: boolean) {
  const store = load();
  const c = store[name] ?? { box: 0, due: today(), reviews: 0 };
  c.box = correct ? Math.min(MAX_BOX, c.box + 1) : 0;
  const d = new Date(today() + "T00:00:00");
  d.setDate(d.getDate() + INTERVALS_DAYS[c.box]);
  c.due = d.toISOString().split("T")[0];
  c.reviews += 1;
  store[name] = c;
  save(store);
}

export function srsStats(): { total: number; due: number; mastered: number } {
  const store = load();
  const mastered = DRILLABLE_OPENINGS.filter((o) => (store[o.name]?.box ?? 0) >= 3).length;
  return { total: DRILLABLE_OPENINGS.length, due: dueOpenings().length, mastered };
}
