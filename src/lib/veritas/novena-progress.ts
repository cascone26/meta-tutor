// Active novena tracking — start date and completed days for in-progress novenas.
// Favorites are handled separately by the existing stars.ts (SectionStar component),
// keyed "novenas:<id>" — no need to duplicate that system here.

export interface ActiveNovena {
  novenaId: string;
  startDate: string; // YYYY-MM-DD, the date day 1 was started/marked
  completedDays: number[];
  startedVia: "manual" | "feast-countdown";
}

const ACTIVE_KEY = "veritas-active-novenas";

function today(): string {
  return new Date().toISOString().split("T")[0];
}

export function getActiveNovenas(): ActiveNovena[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ACTIVE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveActiveNovenas(list: ActiveNovena[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACTIVE_KEY, JSON.stringify(list));
}

export function getActiveNovena(novenaId: string): ActiveNovena | undefined {
  return getActiveNovenas().find((n) => n.novenaId === novenaId);
}

export function startNovena(novenaId: string, startedVia: ActiveNovena["startedVia"] = "manual"): ActiveNovena {
  const list = getActiveNovenas().filter((n) => n.novenaId !== novenaId);
  const entry: ActiveNovena = { novenaId, startDate: today(), completedDays: [], startedVia };
  list.push(entry);
  saveActiveNovenas(list);
  return entry;
}

export function markDayComplete(novenaId: string, day: number) {
  const list = getActiveNovenas();
  let entry = list.find((n) => n.novenaId === novenaId);
  if (!entry) {
    entry = { novenaId, startDate: today(), completedDays: [], startedVia: "manual" };
    list.push(entry);
  }
  if (!entry.completedDays.includes(day)) {
    entry.completedDays.push(day);
    entry.completedDays.sort((a, b) => a - b);
  }
  saveActiveNovenas(list);
}

export function unmarkDay(novenaId: string, day: number) {
  const list = getActiveNovenas();
  const entry = list.find((n) => n.novenaId === novenaId);
  if (entry) {
    entry.completedDays = entry.completedDays.filter((d) => d !== day);
    saveActiveNovenas(list);
  }
}

export function stopNovena(novenaId: string) {
  saveActiveNovenas(getActiveNovenas().filter((n) => n.novenaId !== novenaId));
}

// Day number the user is "currently on" — count of days since start, 1-indexed, clamped to lengthDays.
export function currentDayNumber(entry: ActiveNovena, lengthDays: number): number {
  const start = new Date(entry.startDate + "T00:00:00");
  const now = new Date(today() + "T00:00:00");
  const diffDays = Math.round((now.getTime() - start.getTime()) / 86400000);
  return Math.min(Math.max(diffDays + 1, 1), lengthDays);
}
