// QuizRunner and DailyChallenge only ever GET /api/trivia-progress to display stats -- neither
// ever POSTed a finished session back, so every quiz played was tracked in local component state
// only and vanished on the results screen. This is the one place that reads current totals and
// writes the merged result, so both engines share identical streak/level/category-stat math
// instead of drifting.
const XP_PER_LEVEL = 100;

export interface SessionBreakdownEntry {
  category: string;
  answered: number;
  correct: number;
}

export interface SyncTriviaSessionOpts {
  quizType: "quiz" | "daily";
  breakdown: SessionBreakdownEntry[];
  xpEarned: number;
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function yesterdayStr(): string {
  return new Date(Date.now() - 86400000).toISOString().split("T")[0];
}

function post(body: Record<string, unknown>): Promise<Response> {
  return fetch("/api/trivia-progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function syncTriviaSession({ quizType, breakdown, xpEarned }: SyncTriviaSessionOpts): Promise<void> {
  const sessionAnswered = breakdown.reduce((sum, b) => sum + b.answered, 0);
  if (sessionAnswered === 0) return;
  const sessionCorrect = breakdown.reduce((sum, b) => sum + b.correct, 0);

  try {
    const res = await fetch("/api/trivia-progress");
    if (!res.ok) return;
    const data = await res.json();

    const prevProgress = data.progress || {
      total_answered: 0,
      total_correct: 0,
      streak: 0,
      longest_streak: 0,
      last_played_date: null,
      level: 1,
      xp: 0,
    };
    const prevCategoryStats: Record<string, { answered: number; correct: number }> = {};
    (data.categoryStats || []).forEach((s: { category: string; answered: number; correct: number }) => {
      prevCategoryStats[s.category] = { answered: s.answered, correct: s.correct };
    });
    const prevDailyStats: Record<string, { answered: number; correct: number }> = {};
    (data.dailyStats || []).forEach((s: { date: string; answered: number; correct: number }) => {
      prevDailyStats[s.date] = { answered: s.answered, correct: s.correct };
    });

    const today = todayStr();
    let streak = prevProgress.streak || 0;
    if (prevProgress.last_played_date !== today) {
      streak = prevProgress.last_played_date === yesterdayStr() ? streak + 1 : 1;
    }
    const longestStreak = Math.max(prevProgress.longest_streak || 0, streak);
    const newXp = (prevProgress.xp || 0) + xpEarned;
    const newLevel = 1 + Math.floor(newXp / XP_PER_LEVEL);

    const prevDaily = prevDailyStats[today] || { answered: 0, correct: 0 };

    await Promise.all([
      post({
        action: "updateProgress",
        totalAnswered: (prevProgress.total_answered || 0) + sessionAnswered,
        totalCorrect: (prevProgress.total_correct || 0) + sessionCorrect,
        streak,
        longestStreak,
        lastPlayedDate: today,
        level: newLevel,
        xp: newXp,
      }),
      ...breakdown.map((b) => {
        const prev = prevCategoryStats[b.category] || { answered: 0, correct: 0 };
        return post({
          action: "updateCategoryStats",
          category: b.category,
          answered: prev.answered + b.answered,
          correct: prev.correct + b.correct,
        });
      }),
      post({
        action: "updateDailyStats",
        date: today,
        answered: prevDaily.answered + sessionAnswered,
        correct: prevDaily.correct + sessionCorrect,
      }),
      post({
        action: "logSession",
        quizType,
        category: breakdown.length === 1 ? breakdown[0].category : "mixed",
        questionsCount: sessionAnswered,
        correctCount: sessionCorrect,
      }),
    ]);
  } catch (e) {
    console.error("Failed to sync trivia session:", e);
  }
}
