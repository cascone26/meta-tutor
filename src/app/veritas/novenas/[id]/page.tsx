"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import PageHeader from "@/components/veritas/PageHeader";
import SectionStar from "@/components/veritas/SectionStar";
import { getNovenaById } from "@/lib/veritas/novena-logic";
import {
  getActiveNovena,
  startNovena,
  markDayComplete,
  unmarkDay,
  stopNovena,
  currentDayNumber,
  ActiveNovena,
} from "@/lib/veritas/novena-progress";

export default function NovenaRunnerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const novena = getNovenaById(id);

  const [active, setActive] = useState<ActiveNovena | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  useEffect(() => {
    setActive(getActiveNovena(id) || null);
  }, [id]);

  if (!novena) {
    return (
      <div className="flex h-full flex-col">
        <PageHeader title="Not Found" icon="🙏" />
        <div className="p-6 text-stone-500">
          That novena doesn't exist.{" "}
          <Link href="/veritas/novenas" className="text-amber-500">
            Back to Novenas
          </Link>
        </div>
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

  return (
    <div className="flex h-full flex-col">
      <PageHeader title={novena.title} subtitle={novena.subtitle} icon="🙏" />
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-6 py-5 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {!active ? (
              <button
                onClick={handleStart}
                className="rounded-lg bg-amber-600/90 px-3 py-1.5 text-sm font-medium text-stone-950 hover:bg-amber-500"
              >
                Start This Novena Today
              </button>
            ) : (
              <>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-500">
                  Day {todayDayNumber} of {novena.lengthDays} · started {active.startDate}
                </span>
                <button
                  onClick={handleStop}
                  className="rounded-lg border border-stone-700 px-3 py-1.5 text-xs text-stone-400 hover:border-red-800 hover:text-red-400"
                >
                  Stop
                </button>
              </>
            )}
            <SectionStar
              page="novenas"
              href={`/veritas/novenas/${novena.id}`}
              sectionId={novena.id}
              title={novena.title}
              summary={novena.subtitle}
              className="rounded-lg border border-stone-700 px-3 py-1.5 text-base"
            />
          </div>

          {novena.patronOf.length > 0 && (
            <p className="text-xs text-stone-500">
              <span className="text-stone-600">Patron of:</span> {novena.patronOf.join(", ")}
            </p>
          )}
          {novena.liturgicalNote && (
            <p className="rounded-lg border border-stone-800 bg-stone-900/50 p-3 text-xs text-stone-400">
              {novena.liturgicalNote}
            </p>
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
                  className={`relative rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                    isSelected
                      ? "bg-amber-500/20 text-amber-400"
                      : done
                      ? "bg-stone-800 text-stone-400"
                      : "border border-stone-800 text-stone-500 hover:border-stone-700"
                  } ${isToday ? "ring-1 ring-amber-700" : ""}`}
                >
                  {done ? "✓ " : ""}Day {d.day}
                </button>
              );
            })}
          </div>

          {displayDay === novena.days[0].day && (
            <details className="rounded-xl border border-stone-800 p-4">
              <summary className="cursor-pointer text-sm font-medium text-stone-300">Opening Prayer</summary>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-400">{novena.openingPrayer}</p>
            </details>
          )}

          <div className="rounded-xl border border-amber-900/30 bg-amber-950/5 p-5">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-amber-600">
              Day {dayContent.day}
            </p>
            <h2 className="mb-3 text-lg font-semibold text-stone-100">{dayContent.title}</h2>
            <p className="mb-4 text-sm leading-relaxed text-stone-300">{dayContent.reflection}</p>
            <div className="rounded-lg border border-stone-800 bg-stone-950/60 p-4">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500">Prayer</p>
              <p className="whitespace-pre-line text-sm leading-relaxed text-stone-200">{dayContent.prayer}</p>
            </div>

            {active && (
              <div className="mt-4">
                {active.completedDays.includes(dayContent.day) ? (
                  <button
                    onClick={() => handleUnmark(dayContent.day)}
                    className="rounded-lg bg-stone-800 px-3 py-1.5 text-xs text-stone-300"
                  >
                    ✓ Marked done — undo
                  </button>
                ) : (
                  <button
                    onClick={() => handleMarkDone(dayContent.day)}
                    className="rounded-lg bg-amber-600/90 px-3 py-1.5 text-xs font-medium text-stone-950 hover:bg-amber-500"
                  >
                    Mark Day {dayContent.day} Complete
                  </button>
                )}
              </div>
            )}
          </div>

          {displayDay === novena.days[novena.days.length - 1].day && (
            <details className="rounded-xl border border-stone-800 p-4" open>
              <summary className="cursor-pointer text-sm font-medium text-stone-300">Closing Prayer</summary>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-400">{novena.closingPrayer}</p>
            </details>
          )}

          <Link href="/veritas/novenas" className="inline-block text-xs text-stone-500 hover:text-stone-300">
            ← Back to all novenas
          </Link>
        </div>
      </div>
    </div>
  );
}
