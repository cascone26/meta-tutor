"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getHistory, recordAnswer, NovenaHistoryEntry } from "@/lib/devotions/novena-history";
import { SectionLabel, StatTile } from "@/components/devotions/DevotionsUI";
import { CheckCircleIcon } from "@/components/devotions/DevotionsIcons";

function formatRange(start: string, end: string): string {
  return start === end ? start : `${start} → ${end}`;
}

function daysSince(dateStr: string): number {
  const then = new Date(dateStr + "T00:00:00");
  const now = new Date(new Date().toISOString().split("T")[0] + "T00:00:00");
  return Math.round((now.getTime() - then.getTime()) / 86400000);
}

function HistoryCard({
  h,
  draft,
  onDraftChange,
  onSave,
}: {
  h: NovenaHistoryEntry;
  draft: string;
  onDraftChange: (v: string) => void;
  onSave: () => void;
}) {
  return (
    <div className="d-card p-4">
      <div className="flex items-start justify-between gap-3">
        <Link href={`/devotions/novenas/${h.novenaId}`} className="flex-1 min-w-0">
          <p className="font-medium" style={{ color: "var(--d-text)" }}>{h.title}</p>
          <p className="mt-0.5 text-xs" style={{ color: "var(--d-muted)" }}>{formatRange(h.startDate, h.endDate)}</p>
        </Link>
        <span
          className="rounded-full px-2 py-0.5 text-[11px] shrink-0"
          style={{
            background: h.outcome === "completed" ? "var(--d-success-wash)" : "var(--d-surface-2)",
            color: h.outcome === "completed" ? "var(--d-success)" : "var(--d-muted)",
          }}
        >
          {h.outcome === "completed" ? "Completed" : "Stopped early"}
        </span>
      </div>

      {h.intention && (
        <p className="mt-3 text-sm italic" style={{ color: "var(--d-text)" }}>&ldquo;{h.intention}&rdquo;</p>
      )}

      {h.answer ? (
        <div className="mt-3 flex items-start gap-2 rounded-lg p-3" style={{ background: "var(--d-success-wash)", border: "1px solid var(--d-border)" }}>
          <CheckCircleIcon size={16} className="mt-0.5 shrink-0" />
          <div>
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-success)" }}>
              Answered · {h.answer.date}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>{h.answer.text}</p>
          </div>
        </div>
      ) : (
        <div className="mt-3 space-y-2">
          {h.outcome === "completed" && daysSince(h.endDate) >= 14 && (
            <p className="text-[11px]" style={{ color: "var(--d-accent)" }}>
              Finished {daysSince(h.endDate)} days ago with no answer logged yet — worth a quick check-in?
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              placeholder="How was this answered? (optional, add any time)"
              className="flex-1 rounded-lg px-3 py-2 text-sm outline-none"
              style={{ background: "var(--d-surface-2)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
            />
            <button onClick={onSave} className="d-btn-ghost whitespace-nowrap">
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PrayerHistoryPage() {
  const [history, setHistory] = useState<NovenaHistoryEntry[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleSaveAnswer = (id: string) => {
    const text = (drafts[id] ?? "").trim();
    if (!text) return;
    recordAnswer(id, text);
    setHistory(getHistory());
  };

  const awaitingAnswer = history.filter((h) => !h.answer);
  const answered = history.filter((h) => h.answer);

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Prayer History</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>
          Every novena you've prayed, what you asked for, and — whenever it happens — how it was
          answered. Private to you; add or edit an answer at any time, no deadline.
        </p>
      </div>

      {history.length > 0 && (
        <div className="flex gap-3">
          <StatTile value={history.length} label="Novenas prayed" />
          <StatTile value={history.filter((h) => h.outcome === "completed").length} label="Completed" />
          <StatTile value={answered.length} label="Answered" />
        </div>
      )}

      {history.length === 0 && (
        <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>
          Nothing here yet — finish or stop a novena from its page and it'll land in this journal.
        </p>
      )}

      {awaitingAnswer.length > 0 && (
        <section>
          <SectionLabel>Awaiting an Answer ({awaitingAnswer.length})</SectionLabel>
          <div className="space-y-3">
            {awaitingAnswer.map((h) => (
              <HistoryCard
                key={h.id}
                h={h}
                draft={drafts[h.id] ?? ""}
                onDraftChange={(v) => setDrafts((d) => ({ ...d, [h.id]: v }))}
                onSave={() => handleSaveAnswer(h.id)}
              />
            ))}
          </div>
        </section>
      )}

      {answered.length > 0 && (
        <section>
          <SectionLabel tone="accent">Answered ({answered.length})</SectionLabel>
          <div className="space-y-3">
            {answered.map((h) => (
              <HistoryCard
                key={h.id}
                h={h}
                draft={drafts[h.id] ?? ""}
                onDraftChange={(v) => setDrafts((d) => ({ ...d, [h.id]: v }))}
                onSave={() => handleSaveAnswer(h.id)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
