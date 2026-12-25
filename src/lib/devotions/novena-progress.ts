// Active novena tracking — start date and completed days for in-progress novenas.
// Own lane for the Devotions subject — not shared with Veritas's stars.ts/highlights.ts.

import { recordActivityToday } from "./streak";

export interface ActiveNovena {
  novenaId: string;
  startDate: string; // YYYY-MM-DD, the date day 1 was started/marked
  completedDays: number[];
  startedVia: "manual" | "feast-countdown";
  intention?: string;
}

const ACTIVE_KEY = "devotions-active-novenas";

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

export function startNovena(
  novenaId: string,
  startedVia: ActiveNovena["startedVia"] = "manual",
  intention?: string
): ActiveNovena {
  const list = getActiveNovenas().filter((n) => n.novenaId !== novenaId);
  const entry: ActiveNovena = { novenaId, startDate: today(), completedDays: [], startedVia, intention };
  list.push(entry);
  saveActiveNovenas(list);
  return entry;
}

export function setIntention(novenaId: string, intention: string) {
  const list = getActiveNovenas();
  const entry = list.find((n) => n.novenaId === novenaId);
  if (entry) {
    entry.intention = intention;
    saveActiveNovenas(list);
  }
}

// All days present and marked done — the point at which the day-runner offers
// to close out the novena and record how (if at all) it was answered.
export function isNovenaComplete(entry: ActiveNovena, lengthDays: number): boolean {
  return entry.completedDays.length >= lengthDays;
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
  recordActivityToday();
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
