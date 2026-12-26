// Local-only speed-reading progress: best WPM achieved at full comprehension, plus a
// rolling log of runs. Kept deliberately simple (localStorage, no server) — this is a
// personal practice tool, same storage approach as the Guitar/Devotions trackers.

const KEY = "speed-reading-runs";
const MAX_RUNS = 100;

export interface SpeedRun {
  date: string; // YYYY-MM-DD
  passageId: string;
  wpm: number;
  comprehension: number; // 0-1 fraction correct
}

export function getRuns(): SpeedRun[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function logRun(run: SpeedRun) {
  if (typeof window === "undefined") return;
  const runs = getRuns();
  runs.push(run);
  localStorage.setItem(KEY, JSON.stringify(runs.slice(-MAX_RUNS)));
}

// Best WPM counted only on runs where comprehension was solid (>= 70%) — raw speed
// without understanding isn't a real reading speed, so it shouldn't set the record.
export function getBestWpm(): number {
  const qualifying = getRuns().filter((r) => r.comprehension >= 0.7);
  return qualifying.reduce((max, r) => Math.max(max, r.wpm), 0);
}

export function getAverageWpm(): number {
  const runs = getRuns().filter((r) => r.comprehension >= 0.7);
  if (runs.length === 0) return 0;
  return Math.round(runs.reduce((s, r) => s + r.wpm, 0) / runs.length);
}
