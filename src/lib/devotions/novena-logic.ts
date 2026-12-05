// "What's worth praying right now" — combines the feast calendar, feast-anchored
// novena countdowns, and the user's own in-progress novenas into one ranked
// list of suggestions.

import { NOVENAS, Novena } from "@/lib/devotions-content/novenas";
import { FEAST_CALENDAR, FeastEntry } from "@/lib/devotions-content/feast-calendar";
import { getMysteryForWeekday, MysterySet } from "@/lib/devotions-content/chaplets";
import { getActiveNovenas, currentDayNumber, ActiveNovena } from "./novena-progress";

// ---- Liturgical season (computed, not hardcoded per year) ----

export type LiturgicalSeason = "Advent" | "Christmas" | "Lent" | "Easter" | "Ordinary Time";

function dateOnly(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// Anonymous Gregorian algorithm (Computus) — accurate for any Gregorian-calendar year.
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=March, 4=April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

// First Sunday of Advent: the Sunday closest to (on or before) Nov 30, i.e. 4
// Sundays before Christmas.
function firstSundayOfAdvent(year: number): Date {
  const dec25 = new Date(year, 11, 25);
  const fourthSundayBefore = new Date(dec25);
  const offsetToPriorSunday = dec25.getDay() === 0 ? 7 : dec25.getDay();
  fourthSundayBefore.setDate(dec25.getDate() - offsetToPriorSunday - 21);
  return fourthSundayBefore;
}

export function getLiturgicalSeason(now: Date = new Date()): LiturgicalSeason {
  const today = dateOnly(now);
  const year = today.getFullYear();

  const easterThis = easterSunday(year);
  const ashWednesdayThis = addDays(easterThis, -46);
  const pentecostThis = addDays(easterThis, 49);
  const adventStartThis = firstSundayOfAdvent(year);
  const christmasThis = new Date(year, 11, 25);
  const epiphanyOctaveEndThis = new Date(year, 0, 12); // approx. Baptism of the Lord

  // Christmas season can span the year boundary (prior year's Advent/Christmas).
  const adventStartLastYear = firstSundayOfAdvent(year - 1);
  const christmasLastYear = new Date(year - 1, 11, 25);

  if (today >= ashWednesdayThis && today < easterThis) return "Lent";
  if (today >= easterThis && today <= pentecostThis) return "Easter";
  if (today >= adventStartThis && today < christmasThis) return "Advent";
  if (today >= christmasThis || today <= epiphanyOctaveEndThis) {
    // Either after this year's Christmas, or in January before the season ends
    // (which began with LAST year's Christmas).
    if (today >= christmasThis) return "Christmas";
    if (today <= epiphanyOctaveEndThis) return "Christmas";
  }
  if (today >= adventStartLastYear && today < christmasLastYear) return "Advent"; // unreachable in practice, kept for completeness
  return "Ordinary Time";
}

// Season-aware override of the weekday Rosary mystery — Sundays follow the
// liturgical season rather than the fixed Ordinary-Time default.
export function getRosaryMysteryToday(now: Date = new Date()): MysterySet {
  const weekdayMystery = getMysteryForWeekday(now.getDay());
  if (now.getDay() !== 0) return weekdayMystery; // only Sunday varies by season

  const season = getLiturgicalSeason(now);
  if (season === "Advent" || season === "Christmas") return { name: "Joyful", mysteries: getMysteryForWeekday(1).mysteries };
  if (season === "Lent") return { name: "Sorrowful", mysteries: getMysteryForWeekday(2).mysteries };
  return weekdayMystery; // Easter/Ordinary Time Sunday default is already Glorious
}

// Season-biased fallback — prefer a thematically fitting "anytime" novena for
// the current liturgical season before falling back to the plain day-of-year
// rotation, so Lent doesn't suggest a Christmas-flavored devotion.
const SEASON_PREFERRED_NOVENAS: Partial<Record<LiturgicalSeason, string[]>> = {
  Advent: ["infant-jesus-prague", "holy-family"],
  Lent: ["five-wounds", "precious-blood", "undoer-of-knots"],
  Easter: ["divine-mercy", "holy-spirit"],
};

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
  season: LiturgicalSeason;
  feastsToday: FeastEntry[];
  activeFeastCountdowns: FeastCountdown[]; // sorted nearest-to-feast first
  userActiveNovenas: { novena: Novena; entry: ActiveNovena; dayNumber: number }[];
  evergreenPick: Novena;
  rosaryMystery: MysterySet;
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

  // Nearest feast first: higher dayNumber-relative-to-length means fewer days
  // remain, so sort by days-remaining ascending (most urgent first).
  return results.sort((a, b) => {
    const remainingA = a.novena.lengthDays - a.dayNumber;
    const remainingB = b.novena.lengthDays - b.dayNumber;
    return remainingA - remainingB;
  });
}

export function getTodayFeasts(now: Date = new Date()): FeastEntry[] {
  const key = mmdd(now);
  return FEAST_CALENDAR.filter((f) => f.date === key);
}

export function getEvergreenPick(now: Date = new Date()): Novena {
  const anytimeNovenas = NOVENAS.filter((n) => n.anchor === "anytime");
  const season = getLiturgicalSeason(now);
  const preferredIds = SEASON_PREFERRED_NOVENAS[season];

  if (preferredIds) {
    const preferred = preferredIds
      .map((id) => NOVENAS.find((n) => n.id === id))
      .filter((n): n is Novena => n !== undefined);
    if (preferred.length > 0) {
      const dayOfYear = Math.floor(
        (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
      );
      return preferred[dayOfYear % preferred.length];
    }
  }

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
    season: getLiturgicalSeason(now),
    feastsToday,
    activeFeastCountdowns,
    userActiveNovenas: userActive,
    evergreenPick,
    rosaryMystery: getRosaryMysteryToday(now),
  };
}

export function getNovenaById(id: string): Novena | undefined {
  return NOVENAS.find((n) => n.id === id);
}
