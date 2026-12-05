// Prayer history / "answered prayers" journal for completed or stopped
// novenas — the Intercede-style feature Jacob asked to match: a private log
// of what was prayed for and (whenever it happens, no deadline) how it was
// answered. Own lane, not shared with favorites.ts or novena-progress.ts's
// in-progress tracking — this is the archive those entries land in once a
// novena is finished or abandoned.

export interface NovenaHistoryEntry {
  id: string; // `${novenaId}-${startDate}` -- unique per run, supports re-praying the same novena later
  novenaId: string;
  title: string;
  startDate: string;
  endDate: string;
  outcome: "completed" | "stopped";
  intention?: string;
  answer?: { text: string; date: string };
}

const KEY = "devotions-history";

function today(): string {
  return new Date().toISOString().split("T")[0];
}

export function getHistory(): NovenaHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(list: NovenaHistoryEntry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function archiveNovena(entry: {
  novenaId: string;
  title: string;
  startDate: string;
  outcome: "completed" | "stopped";
  intention?: string;
}): NovenaHistoryEntry {
  const list = getHistory();
  const record: NovenaHistoryEntry = {
    id: `${entry.novenaId}-${entry.startDate}`,
    novenaId: entry.novenaId,
    title: entry.title,
    startDate: entry.startDate,
    endDate: today(),
    outcome: entry.outcome,
    intention: entry.intention,
  };
  list.unshift(record);
  saveHistory(list);
  return record;
}

export function recordAnswer(historyId: string, text: string) {
  const list = getHistory();
  const entry = list.find((h) => h.id === historyId);
  if (entry) {
    entry.answer = { text, date: today() };
    saveHistory(list);
  }
}

// Most recent intention on file for this novena (across every past run) —
// used to carry the intention forward when the user restarts the same
// novena, same as Intercede's "restart, carrying over intentions."
export function lastIntentionFor(novenaId: string): string | undefined {
  return getHistory().find((h) => h.novenaId === novenaId && h.intention)?.intention;
}
