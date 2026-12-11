// Puzzle-of-the-Day streak — same localStorage pattern as guitar/progress.ts's
// getStreak()/recordPracticeToday(), Chess's own lane (not the generic subject-progress
// backend, which only tracks completed quiz-style results, not "did you check in today").
// Gives Chess the daily pull-back hook Trivia already has for its daily challenges.

export type DailyPuzzleStreak = {
  currentStreak: number;
  longestStreak: number;
  lastSolvedDate: string; // YYYY-MM-DD
};

const KEY = "chess-daily-puzzle-streak";

function today(): string {
  return new Date().toISOString().split("T")[0];
}
function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function getDailyStreak(): DailyPuzzleStreak {
  if (typeof window === "undefined") return { currentStreak: 0, longestStreak: 0, lastSolvedDate: "" };
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { currentStreak: 0, longestStreak: 0, lastSolvedDate: "" };
  } catch {
    return { currentStreak: 0, longestStreak: 0, lastSolvedDate: "" };
  }
}

export function isDailyPuzzleSolvedToday(): boolean {
  return getDailyStreak().lastSolvedDate === today();
}

export function recordDailyPuzzleSolved(): DailyPuzzleStreak {
  const data = getDailyStreak();
  const t = today();
  if (data.lastSolvedDate !== t) {
    data.currentStreak = data.lastSolvedDate === yesterday() ? data.currentStreak + 1 : 1;
    data.longestStreak = Math.max(data.longestStreak, data.currentStreak);
    data.lastSolvedDate = t;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Failed to save chess daily-puzzle streak:", e);
    }
  }
  return data;
}
