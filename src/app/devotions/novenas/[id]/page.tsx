"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { getNovenaById } from "@/lib/devotions/novena-logic";
import {
  getActiveNovena,
  startNovena,
  markDayComplete,
  unmarkDay,
  stopNovena,
  currentDayNumber,
  ActiveNovena,
} from "@/lib/devotions/novena-progress";
import { isFavoriteNovena, toggleFavoriteNovena } from "@/lib/devotions/favorites";
import { StarFilledIcon, StarOutlineIcon } from "@/components/devotions/DevotionsIcons";

export default function NovenaRunnerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const novena = getNovenaById(id);

  const [active, setActive] = useState<ActiveNovena | null>(null);
  const [isFav, setIsFav] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  useEffect(() => {
    setActive(getActiveNovena(id) || null);
    setIsFav(isFavoriteNovena(id));
  }, [id]);

  if (!novena) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <p style={{ color: "var(--d-muted)" }}>
          That novena doesn't exist.{" "}
          <Link href="/devotions/novenas" style={{ color: "var(--d-accent)" }}>
            Back to Novenas
          </Link>
        </p>
      </div>
    );
  }

  const todayDayNumber = active ? currentDayNumber(active, novena.lengthDays) : null;
  const displayDay = selectedDay ?? todayDayNumber ?? 1;
  const dayContent = novena.days.find((d) => d.day === displayDay) ?? novena.days[0];

  const handleStart = () => {
    const entry = startNovena(novena.id, "manual");
    setActive(entry);
    setSelectedDay(null);
  };

  const handleMarkDone = (day: number) => {
    markDayComplete(novena.id, day);
    setActive(getActiveNovena(novena.id) || null);
  };

  const handleUnmark = (day: number) => {
    unmarkDay(novena.id, day);
    setActive(getActiveNovena(novena.id) || null);
  };

  const handleStop = () => {
    stopNovena(novena.id);
    setActive(null);
    setSelectedDay(null);
  };

  const handleToggleFav = () => {
    setIsFav(toggleFavoriteNovena(novena.id));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>{novena.title}</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>{novena.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!active ? (
          <button onClick={handleStart} className="d-btn">Start This Novena Today</button>
        ) : (
          <>
            <span className="rounded-full px-3 py-1 text-sm font-medium" style={{ background: "var(--d-accent-wash)", color: "var(--d-accent)" }}>
              Day {todayDayNumber} of {novena.lengthDays} · started {active.startDate}
            </span>
            <button onClick={handleStop} className="d-btn-ghost">Stop</button>
          </>
        )}
        <button onClick={handleToggleFav} aria-label="Toggle favorite" className="d-icon-btn" style={{ color: "var(--d-accent)" }}>
          {isFav ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
        </button>
      </div>

      {novena.patronOf.length > 0 && (
        <p className="text-xs" style={{ color: "var(--d-muted)" }}>
          <span style={{ color: "var(--d-muted)" }}>Patron of:</span> {novena.patronOf.join(", ")}
        </p>
      )}
      {novena.liturgicalNote && (
        <p className="d-card p-3 text-xs" style={{ color: "var(--d-muted)" }}>{novena.liturgicalNote}</p>
      )}

      <div className="flex flex-wrap gap-1.5">
        {novena.days.map((d) => {
          const done = active?.completedDays.includes(d.day);
          const isToday = todayDayNumber === d.day;
          const isSelected = displayDay === d.day;
          return (
            <button
              key={d.day}
              onClick={() => setSelectedDay(d.day)}
              className="rounded-lg px-2.5 py-1.5 text-xs"
              style={{
                background: isSelected ? "var(--d-accent-wash)" : done ? "var(--d-surface-2)" : "transparent",
                color: isSelected ? "var(--d-accent)" : done ? "var(--d-muted)" : "var(--d-muted)",
                border: isSelected ? "none" : `1px solid var(--d-border)`,
                outline: isToday ? "1px solid var(--d-accent-dark)" : "none",
              }}
            >
              {done ? "✓ " : ""}Day {d.day}
            </button>
          );
        })}
      </div>

      {displayDay === novena.days[0].day && (
        <details className="d-card p-4">
          <summary className="cursor-pointer text-sm font-medium" style={{ color: "var(--d-text)" }}>Opening Prayer</summary>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--d-muted)" }}>{novena.openingPrayer}</p>
        </details>
      )}

      <div className="d-card p-5" style={{ borderColor: "var(--d-accent-wash)" }}>
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-accent)" }}>
          Day {dayContent.day}
        </p>
        <h2 className="mb-3 text-lg font-semibold" style={{ color: "var(--d-text)" }}>{dayContent.title}</h2>
        <p className="mb-4 text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>{dayContent.reflection}</p>
        <div className="rounded-lg p-4" style={{ background: "var(--d-surface-2)", border: "1px solid var(--d-border)" }}>
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>Prayer</p>
          <p className="whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--d-text)" }}>{dayContent.prayer}</p>
        </div>

        {active && (
          <div className="mt-4">
            {active.completedDays.includes(dayContent.day) ? (
              <button onClick={() => handleUnmark(dayContent.day)} className="d-btn-ghost">
                ✓ Marked done — undo
              </button>
            ) : (
              <button onClick={() => handleMarkDone(dayContent.day)} className="d-btn">
                Mark Day {dayContent.day} Complete
              </button>
            )}
          </div>
        )}
      </div>

      {displayDay === novena.days[novena.days.length - 1].day && (
        <details className="d-card p-4" open>
          <summary className="cursor-pointer text-sm font-medium" style={{ color: "var(--d-text)" }}>Closing Prayer</summary>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--d-muted)" }}>{novena.closingPrayer}</p>
        </details>
      )}

      <Link href="/devotions/novenas" className="inline-block text-xs" style={{ color: "var(--d-muted)" }}>
        ← Back to all novenas
      </Link>
    </div>
  );
}
