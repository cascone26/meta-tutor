"use client";

import { useState } from "react";
import { DEVOTIONS, DevotionCategory, getMysteryForWeekday } from "@/lib/devotions-content/chaplets";
import { StarFilledIcon, StarOutlineIcon } from "@/components/devotions/DevotionsIcons";
import { isFavoriteChaplet, toggleFavoriteChaplet } from "@/lib/devotions/favorites";
import { recordActivityToday } from "@/lib/devotions/streak";
import { CheckCircleIcon } from "@/components/devotions/DevotionsIcons";

const CATEGORY_LABELS: Record<DevotionCategory, string> = {
  chaplet: "Chaplets",
  litany: "Litanies",
  "daily-prayer": "Daily Prayers",
};

const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: "0.4rem 0.75rem",
  borderRadius: "9999px",
  fontSize: "0.85rem",
  background: active ? "var(--d-accent-wash)" : "transparent",
  color: active ? "var(--d-accent)" : "var(--d-muted)",
});

export default function ChapletsPage() {
  const [filter, setFilter] = useState<DevotionCategory | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [, forceRefresh] = useState(0);
  const [prayedToday, setPrayedToday] = useState<Set<string>>(new Set());

  // Membrane finding (2026-12-25, insighttimer.com): the daily streak should
  // reflect ANY real devotion, not just novena day-marking — chaplets/litanies
  // had no completion signal at all before this, so the streak silently never
  // moved for anyone whose daily prayer is a chaplet rather than a novena.
  function handlePrayed(id: string) {
    recordActivityToday();
    setPrayedToday((prev) => new Set(prev).add(id));
  }

  const today = new Date();
  const mystery = getMysteryForWeekday(today.getDay());

  const filtered = filter === "all" ? DEVOTIONS : DEVOTIONS.filter((d) => d.category === filter);

  const handleToggleFav = (id: string) => {
    toggleFavoriteChaplet(id);
    forceRefresh((n) => n + 1);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Chaplets & Litanies</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>
          No deadline, no intention required — pray these whenever you have five minutes and nothing else to pray.
        </p>
      </div>

      {/* Today's Rosary mystery widget */}
      <div className="d-card p-4" style={{ borderColor: "var(--d-accent)" }}>
        <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--d-accent)" }}>
          Today's Rosary Mystery — {today.toLocaleDateString(undefined, { weekday: "long" })}
        </p>
        <p className="font-medium" style={{ color: "var(--d-text)" }}>{mystery.name} Mysteries</p>
        <ol className="mt-2 space-y-0.5 text-sm list-decimal list-inside" style={{ color: "var(--d-muted)" }}>
          {mystery.mysteries.map((m) => <li key={m}>{m}</li>)}
        </ol>
      </div>

      <div className="flex gap-1 flex-wrap">
        {(["all", "chaplet", "litany", "daily-prayer"] as const).map((c) => (
          <button key={c} onClick={() => setFilter(c)} style={tabBtn(filter === c)}>
            {c === "all" ? "All" : CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((d) => {
          const isOpen = expanded === d.id;
          return (
            <div key={d.id} className="d-card overflow-hidden">
              {/* role="button" div, not a <button> -- the favorite star below is
                  a real <button>, and a <button> can't legally nest inside
                  another <button> (the browser silently un-nests it, which was
                  causing a hydration mismatch on every load of this page). */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setExpanded(isOpen ? null : d.id)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpanded(isOpen ? null : d.id); } }}
                className="w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer"
              >
                <div>
                  <p className="font-medium" style={{ color: "var(--d-text)" }}>{d.title}</p>
                  <p className="mt-0.5 text-sm" style={{ color: "var(--d-muted)" }}>{d.subtitle}</p>
                  {d.whenToPray && (
                    <p className="mt-1 text-[11px]" style={{ color: "var(--d-accent)" }}>{d.whenToPray}</p>
                  )}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleToggleFav(d.id); }}
                  aria-label="Toggle favorite"
                  style={{ color: "var(--d-accent)" }}
                  className="shrink-0"
                >
                  {isFavoriteChaplet(d.id) ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
                </button>
              </div>
              {isOpen && (
                <div className="px-4 pb-4 space-y-3" style={{ borderTop: "1px solid var(--d-border)" }}>
                  {d.sections.map((s) => (
                    <div key={s.heading} className="pt-3">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>
                        {s.heading}
                      </p>
                      <p className="whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>
                        {s.text}
                      </p>
                    </div>
                  ))}
                  <button
                    onClick={() => handlePrayed(d.id)}
                    disabled={prayedToday.has(d.id)}
                    className="flex items-center gap-1.5 text-sm font-medium rounded-lg px-3 py-2"
                    style={{
                      background: prayedToday.has(d.id) ? "var(--d-success-wash)" : "var(--d-accent-wash)",
                      color: prayedToday.has(d.id) ? "var(--d-success)" : "var(--d-accent)",
                    }}
                  >
                    <CheckCircleIcon size={16} />
                    {prayedToday.has(d.id) ? "Logged for today" : "I prayed this"}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
