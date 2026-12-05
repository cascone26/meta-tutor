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
  setIntention,
  isNovenaComplete,
  currentDayNumber,
  ActiveNovena,
} from "@/lib/devotions/novena-progress";
import { isFavoriteNovena, toggleFavoriteNovena } from "@/lib/devotions/favorites";
import { archiveNovena, recordAnswer, lastIntentionFor, previousAnsweredRun, NovenaHistoryEntry } from "@/lib/devotions/novena-history";
import { downloadNovenaICS } from "@/lib/devotions/ics-export";
import { StarFilledIcon, StarOutlineIcon, ChevronDownIcon } from "@/components/devotions/DevotionsIcons";
import { SectionLabel, ProgressBar } from "@/components/devotions/DevotionsUI";

const WEEK_SIZE = 7;

function Disclosure({ label, defaultOpen = false, children }: { label: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="d-card p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-sm font-medium"
        style={{ color: "var(--d-text)" }}
      >
        {label}
        <ChevronDownIcon size={16} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {open && (
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--d-muted)" }}>{children}</p>
      )}
    </div>
  );
}

export default function NovenaRunnerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const novena = getNovenaById(id);

  const [active, setActive] = useState<ActiveNovena | null>(null);
  const [isFav, setIsFav] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [intentionDraft, setIntentionDraft] = useState("");
  const [finished, setFinished] = useState(false);
  const [answerDraft, setAnswerDraft] = useState("");
  const [testimonial, setTestimonial] = useState<NovenaHistoryEntry | undefined>(undefined);

  useEffect(() => {
    const entry = getActiveNovena(id) || null;
    setActive(entry);
    setIsFav(isFavoriteNovena(id));
    setIntentionDraft(entry?.intention ?? lastIntentionFor(id) ?? "");
    setFinished(false);
    setAnswerDraft("");
    setTestimonial(previousAnsweredRun(id));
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
  const completedCount = active?.completedDays.length ?? 0;

  const weeks: typeof novena.days[] = [];
  for (let i = 0; i < novena.days.length; i += WEEK_SIZE) weeks.push(novena.days.slice(i, i + WEEK_SIZE));
  const showWeekTabs = weeks.length > 1;
  const visibleWeekIndex = Math.min(weeks.length - 1, Math.floor((displayDay - 1) / WEEK_SIZE));
  const visibleDays = showWeekTabs ? weeks[visibleWeekIndex] : novena.days;

  const handleStart = () => {
    const entry = startNovena(novena.id, "manual", intentionDraft.trim() || undefined);
    setActive(entry);
    setSelectedDay(null);
    setFinished(false);
  };

  const handleMarkDone = (day: number) => {
    markDayComplete(novena.id, day);
    setActive(getActiveNovena(novena.id) || null);
  };

  const handleUnmark = (day: number) => {
    unmarkDay(novena.id, day);
    setActive(getActiveNovena(novena.id) || null);
  };

  const handleIntentionBlur = () => {
    if (active) setIntention(novena.id, intentionDraft.trim());
  };

  // Early stop — before every day is marked done. Archives whatever progress
  // was made (so it's not just silently lost) but skips the "how was this
  // answered" prompt, since the novena wasn't actually completed.
  const handleStop = () => {
    if (active && active.completedDays.length > 0) {
      archiveNovena({ novenaId: novena.id, title: novena.title, startDate: active.startDate, outcome: "stopped", intention: active.intention });
    }
    stopNovena(novena.id);
    setActive(null);
    setSelectedDay(null);
  };

  // All days done — close out the novena, archive it with its intention, and
  // offer to record how (if at all) it was answered before clearing the
  // active entry. The entry stays "active" (so the day grid/intention box
  // keep showing) until this is confirmed, matching Intercede's own
  // finish-then-journal flow rather than silently vanishing.
  const handleFinish = () => {
    if (!active) return;
    const record = archiveNovena({ novenaId: novena.id, title: novena.title, startDate: active.startDate, outcome: "completed", intention: active.intention });
    if (answerDraft.trim()) {
      recordAnswer(record.id, answerDraft.trim());
    }
    stopNovena(novena.id);
    setActive(null);
    setFinished(true);
  };

  const handleToggleFav = () => {
    setIsFav(toggleFavoriteNovena(novena.id));
  };

  const handleExportICS = () => {
    if (active) {
      const start = new Date(active.startDate + "T00:00:00");
      downloadNovenaICS(novena, start, (todayDayNumber ?? 1));
    } else {
      downloadNovenaICS(novena, new Date(), 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>{novena.title}</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>{novena.subtitle}</p>
      </div>

      {finished && (
        <div className="d-card p-4" style={{ borderColor: "var(--d-success)" }}>
          <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>Novena completed — added to your{" "}
            <Link href="/devotions/history" style={{ color: "var(--d-accent)" }}>Prayer History</Link>.
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--d-muted)" }}>
            You can record (or come back and record later) how it was answered from there.
          </p>
        </div>
      )}

      {/* ─── This novena: status, progress, patronage, intention — one place ─── */}
      <section className="d-card p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!active ? (
            <button onClick={handleStart} className="d-btn">Start This Novena Today</button>
          ) : (
            <div className="flex-1 min-w-[180px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium" style={{ color: "var(--d-text)" }}>
                  Day {todayDayNumber} of {novena.lengthDays}
                </span>
                <span className="text-xs" style={{ color: "var(--d-muted)" }}>started {active.startDate}</span>
              </div>
              <div className="mt-2">
                <ProgressBar value={completedCount} max={novena.lengthDays} />
              </div>
            </div>
          )}
          <div className="flex items-center gap-1 shrink-0">
            {active && <button onClick={handleStop} className="d-btn-ghost">Stop</button>}
            <button onClick={handleExportICS} className="d-btn-ghost" title="Download day-by-day reminders for your phone's Calendar app">
              📅 Add to Calendar
            </button>
            <button onClick={handleToggleFav} aria-label="Toggle favorite" className="d-icon-btn" style={{ color: "var(--d-accent)" }}>
              {isFav ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
            </button>
          </div>
        </div>

        {!active && testimonial && (
          <div className="rounded-lg p-3" style={{ background: "var(--d-success-wash)", border: "1px solid var(--d-border)" }}>
            <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-success)" }}>
              This one has come through before
            </p>
            {testimonial.intention && (
              <p className="mt-1 text-xs italic" style={{ color: "var(--d-text)" }}>&ldquo;{testimonial.intention}&rdquo;</p>
            )}
            <p className="mt-1 text-sm" style={{ color: "var(--d-text)" }}>{testimonial.answer?.text}</p>
          </div>
        )}

        {(novena.patronOf.length > 0 || novena.liturgicalNote) && (
          <div className="text-xs space-y-1" style={{ color: "var(--d-muted)" }}>
            {novena.patronOf.length > 0 && <p><span>Patron of:</span> {novena.patronOf.join(", ")}</p>}
            {novena.liturgicalNote && <p>{novena.liturgicalNote}</p>}
          </div>
        )}

        <div>
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>
            Intention
          </label>
          <input
            value={intentionDraft}
            onChange={(e) => setIntentionDraft(e.target.value)}
            onBlur={handleIntentionBlur}
            placeholder="What are you praying for? (private, saved with this novena)"
            className="w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={{ background: "var(--d-surface-2)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
          />
        </div>
      </section>

      {active && isNovenaComplete(active, novena.lengthDays) && (
        <section className="d-card p-4" style={{ borderColor: "var(--d-accent)" }}>
          <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>All {novena.lengthDays} days done.</p>
          <p className="mt-1 text-xs" style={{ color: "var(--d-muted)" }}>
            Has it been answered yet? Write it down now, or finish and add it later from Prayer History.
          </p>
          <textarea
            value={answerDraft}
            onChange={(e) => setAnswerDraft(e.target.value)}
            placeholder="How was this answered? (optional)"
            rows={2}
            className="mt-2 w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={{ background: "var(--d-surface-2)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
          />
          <button onClick={handleFinish} className="d-btn mt-2">Finish Novena</button>
        </section>
      )}

      {/* ─── Day navigator ─── */}
      <section>
        <SectionLabel>{showWeekTabs ? `Days — Week ${visibleWeekIndex + 1} of ${weeks.length}` : "Days"}</SectionLabel>

        {showWeekTabs && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {weeks.map((week, i) => (
              <button
                key={i}
                onClick={() => setSelectedDay(week[0].day)}
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  background: i === visibleWeekIndex ? "var(--d-accent-wash)" : "transparent",
                  color: i === visibleWeekIndex ? "var(--d-accent)" : "var(--d-muted)",
                  border: i === visibleWeekIndex ? "none" : "1px solid var(--d-border)",
                }}
              >
                Week {i + 1}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {visibleDays.map((d) => {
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
      </section>

      {displayDay === novena.days[0].day && (
        <Disclosure label="Opening Prayer">{novena.openingPrayer}</Disclosure>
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
        <Disclosure label="Closing Prayer" defaultOpen>{novena.closingPrayer}</Disclosure>
      )}

      <Link href="/devotions/novenas" className="inline-block text-xs" style={{ color: "var(--d-muted)" }}>
        ← Back to all novenas
      </Link>
    </div>
  );
}
