// "What's worth praying right now" — combines the feast calendar, feast-anchored
// novena countdowns, and the user's own in-progress novenas into one ranked
// list of suggestions.

import { NOVENAS, Novena } from "@/lib/devotions-content/novenas";
import { FEAST_CALENDAR, FeastEntry } from "@/lib/devotions-content/feast-calendar";
import { getActiveNovenas, currentDayNumber, ActiveNovena } from "./novena-progress";

function mmdd(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${m}-${day}`;
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export interface FeastCountdown {
  novena: Novena;
  dayNumber: number;
  feastEntry?: FeastEntry;
}

export interface TodaySuggestions {
  todayMMDD: string;
  feastsToday: FeastEntry[];
  activeFeastCountdowns: FeastCountdown[];
  userActiveNovenas: { novena: Novena; entry: ActiveNovena; dayNumber: number }[];
  evergreenPick: Novena;
}

export function getActiveFeastCountdowns(now: Date = new Date()): FeastCountdown[] {
  const results: FeastCountdown[] = [];
  const year = now.getFullYear();

  for (const novena of NOVENAS) {
    if (novena.anchor !== "feast" || !novena.feastDate) continue;
    const [fm, fd] = novena.feastDate.split("-").map(Number);

    const feastDateThisYear = new Date(year, fm - 1, fd);
    const windowStart = addDays(feastDateThisYear, -novena.lengthDays);
    const windowEndExclusive = feastDateThisYear;

    if (now >= windowStart && now < windowEndExclusive) {
      const diffDays = Math.round((now.getTime() - windowStart.getTime()) / 86400000);
      const dayNumber = diffDays + 1;
      const feastEntry = FEAST_CALENDAR.find((f) => f.date === novena.feastDate && f.novenaId === novena.id);
      results.push({ novena, dayNumber, feastEntry });
    }
  }

  return results;
}

export function getTodayFeasts(now: Date = new Date()): FeastEntry[] {
  const key = mmdd(now);
  return FEAST_CALENDAR.filter((f) => f.date === key);
}

export function getEvergreenPick(now: Date = new Date()): Novena {
  const anytimeNovenas = NOVENAS.filter((n) => n.anchor === "anytime");
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return anytimeNovenas[dayOfYear % anytimeNovenas.length];
}

export function getTodaySuggestions(now: Date = new Date()): TodaySuggestions {
  const activeFeastCountdowns = getActiveFeastCountdowns(now);
  const feastsToday = getTodayFeasts(now);
  const evergreenPick = getEvergreenPick(now);

  const userActive = getActiveNovenas()
    .map((entry) => {
      const novena = NOVENAS.find((n) => n.id === entry.novenaId);
      if (!novena) return null;
      return { novena, entry, dayNumber: currentDayNumber(entry, novena.lengthDays) };
    })
    .filter((x): x is { novena: Novena; entry: ActiveNovena; dayNumber: number } => x !== null);

  return {
    todayMMDD: mmdd(now),
    feastsToday,
    activeFeastCountdowns,
    userActiveNovenas: userActive,
    evergreenPick,
  };
}

export function getNovenaById(id: string): Novena | undefined {
  return NOVENAS.find((n) => n.id === id);
}
