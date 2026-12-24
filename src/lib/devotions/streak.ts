// Daily prayer streak — membrane finding (2026-12-23, hallow.com): a persistent
// daily-streak counter paired with the liturgical calendar is the habit-forming
// half of Hallow's "calendar + streak" pattern; Devotions already has the
// calendar (/devotions/calendar) but nothing tracking daily return visits.
// Deliberately its own tiny log (YYYY-MM-DD set) rather than deriving "did they
// pray today" from ActiveNovena.completedDays — completedDays only proves a day
// NUMBER was marked, not which calendar date it happened on (a user can mark
// days 1-3 in one sitting after a gap), so it can't honestly answer "did the
// user show up today" across every novena at once. This log is written by the
// one real completion action that exists today (markDayComplete).

const LOG_KEY = "devotions-activity-log";
const MAX_LOG_DAYS = 400; // trim indefinitely-growing localStorage; well past any real streak

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function getLog(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function recordActivityToday() {
  if (typeof window === "undefined") return;
  const log = getLog();
  const t = todayStr();
  if (!log.includes(t)) {
    log.push(t);
    log.sort();
    localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(-MAX_LOG_DAYS)));
  }
}

// Consecutive calendar days of recorded activity, ending today or yesterday —
// yesterday still counts so the streak doesn't zero out before the user has
// had a chance to pray today.
export function getCurrentStreak(): number {
  const days = new Set(getLog());
  if (days.size === 0) return 0;

  const cursor = new Date(todayStr() + "T00:00:00");
  if (!days.has(todayStr())) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(cursor.toISOString().split("T")[0])) return 0;
  }

  let streak = 0;
  while (days.has(cursor.toISOString().split("T")[0])) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function hasPrayedToday(): boolean {
  return getLog().includes(todayStr());
}
