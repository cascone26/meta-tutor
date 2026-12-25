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

// Membrane finding (2026-12-25, duolingo.com): reframing a missed day from a verdict
// ("streak broken") to a transaction ("spent a freeze") lets people miss a day without
// the shame-driven dropout a hard reset causes. One free freeze per rolling 30-day
// window, granted automatically (no purchase/equip mechanic here) — covers exactly one
// gap day so a single missed day doesn't erase real consecutive history before it.
const FREEZE_LOG_KEY = "devotions-streak-freezes";
const FREEZE_COOLDOWN_DAYS = 30;

function getFreezeLog(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FREEZE_LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function daysBetween(aIso: string, bIso: string): number {
  return Math.round((new Date(bIso + "T00:00:00").getTime() - new Date(aIso + "T00:00:00").getTime()) / 86400000);
}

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
// had a chance to pray today. Bridges at most one gap day using a freeze (see
// above) if one is available and hasn't already been spent on a different gap.
export function getCurrentStreak(): number {
  const days = new Set(getLog());
  if (days.size === 0) return 0;

  const existingFreezes = new Set(getFreezeLog());
  const today = todayStr();
  const cursor = new Date(today + "T00:00:00");
  if (!days.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
    const y = cursor.toISOString().split("T")[0];
    if (!days.has(y) && !existingFreezes.has(y)) return 0;
  }

  let streak = 0;
  let freezeSpentThisWalk = false;
  const newlySpent: string[] = [];
  while (true) {
    const d = cursor.toISOString().split("T")[0];
    if (days.has(d)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    if (existingFreezes.has(d)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    if (!freezeSpentThisWalk) {
      const lastFreeze = Array.from(existingFreezes).sort().pop();
      const cooldownClear = !lastFreeze || daysBetween(lastFreeze, d) >= FREEZE_COOLDOWN_DAYS;
      if (cooldownClear) {
        freezeSpentThisWalk = true;
        newlySpent.push(d);
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
        continue;
      }
    }
    break;
  }

  if (newlySpent.length > 0 && typeof window !== "undefined") {
    const updated = [...getFreezeLog(), ...newlySpent].slice(-20);
    localStorage.setItem(FREEZE_LOG_KEY, JSON.stringify(updated));
  }

  return streak;
}

export function getFreezeStatus(): { available: boolean; nextAvailableDate: string | null } {
  const log = getFreezeLog();
  if (log.length === 0) return { available: true, nextAvailableDate: null };
  const last = log.sort().pop()!;
  const today = todayStr();
  if (daysBetween(last, today) >= FREEZE_COOLDOWN_DAYS) return { available: true, nextAvailableDate: null };
  const next = new Date(last + "T00:00:00");
  next.setDate(next.getDate() + FREEZE_COOLDOWN_DAYS);
  return { available: false, nextAvailableDate: next.toISOString().split("T")[0] };
}

export function hasPrayedToday(): boolean {
  return getLog().includes(todayStr());
}

// Membrane finding (2026-12-25, headspace.com): a broken streak is a loss-aversion
// trigger that can make someone quit for good if the UI just resets to the same
// blank "start your streak" copy a true first-time visitor sees — that reads as
// starting over from nothing, when really they have real history. Distinguishing
// "never prayed" from "prayed before, streak lapsed" lets the UI say "welcome back"
// instead, which is the whole point of soft-recovery messaging.
export function hasAnyHistory(): boolean {
  return getLog().length > 0;
}
