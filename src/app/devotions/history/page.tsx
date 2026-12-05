"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getHistory, recordAnswer, NovenaHistoryEntry } from "@/lib/devotions/novena-history";

function formatRange(start: string, end: string): string {
  return start === end ? start : `${start} → ${end}`;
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

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Prayer History</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>
          Every novena you've prayed, what you asked for, and — whenever it happens — how it was
          answered. Private to you; add or edit an answer at any time, no deadline.
        </p>
      </div>

      {history.length === 0 && (
        <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>
          Nothing here yet — finish or stop a novena from its page and it'll land in this journal.
        </p>
      )}

      <div className="space-y-3">
        {history.map((h) => (
          <div key={h.id} className="d-card p-4">
            <div className="flex items-start justify-between gap-3">
              <Link href={`/devotions/novenas/${h.novenaId}`} className="flex-1">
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
              <div className="mt-3 rounded-lg p-3" style={{ background: "var(--d-success-wash)", border: "1px solid var(--d-border)" }}>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-success)" }}>
                  Answered · {h.answer.date}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>{h.answer.text}</p>
              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  value={drafts[h.id] ?? ""}
                  onChange={(e) => setDrafts((d) => ({ ...d, [h.id]: e.target.value }))}
                  placeholder="How was this answered? (optional, add any time)"
                  className="flex-1 rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--d-surface-2)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
                />
                <button onClick={() => handleSaveAnswer(h.id)} className="d-btn-ghost whitespace-nowrap">
                  Save
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
