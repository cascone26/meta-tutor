// Real completion status for a pack's Daily 5, read from the same localStorage
// shape DailyChallenge.tsx itself writes (see DailyData there) — used to drive
// hub-page banners so "done today" reflects the actual stored result, never a
// guess.

interface DailyData {
  date: string;
  questionIds: string[];
  completed: boolean;
  correct: number;
}

export interface DailyStatus {
  completed: boolean;
  correct: number | null;
}

export function getDailyStatus(storageKey: string): DailyStatus {
  if (typeof window === "undefined") return { completed: false, correct: null };
  try {
    const today = new Date().toISOString().split("T")[0];
    const raw = localStorage.getItem(storageKey);
    const history: DailyData[] = raw ? JSON.parse(raw) : [];
    const todayData = history.find((d) => d.date === today);
    return todayData?.completed
      ? { completed: true, correct: todayData.correct }
      : { completed: false, correct: null };
  } catch {
    return { completed: false, correct: null };
  }
}
