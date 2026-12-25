"use client";

import { useState } from "react";
import type { SubjectContent } from "@/lib/rca-content/types";
import { todaysLessonNumber } from "@/lib/rca-content/types";
import { currentLessonNumber, isPacingCurrent, centralToday } from "@/lib/rca";
import { useRcaPacingOffsets } from "@/lib/rca-pacing-client";
import { getTeacherWatchFor } from "@/lib/rca-content/teacher-watchfor";
import { chartsForLesson } from "@/lib/rca-content/latin-grammar-charts";
import GrammarChart from "@/components/rca/GrammarChart";

// The lesson-number + key-points block on /rca/today, as its own client island
// so it can apply the same persisted pacing offset LessonViewer uses (see
// /api/rca-pacing) — otherwise a correction made on a class's detail page
// wouldn't be reflected on the whiteboard-cram day view, which defeats the
// point of correcting it in the first place.
export default function PacedLesson({ classId, content, weekday, date }: { classId: string; content: SubjectContent; weekday: string; date?: Date }) {
  const total = content.lessons.length;
  // Must estimate against THIS card's own date, not implicit "real today" —
  // on a multi-day view (e.g. /rca/week showing both Monday and Thursday
  // cards) every card used to fall back to centralToday() regardless of
  // which day it represented, so a card for a few days out could land on
  // last week's pacing (found 2026-09-20: Sunday-rendered Monday card showed
  // the prior week's lesson instead of the upcoming week's). See LessonViewer's
  // referenceDate for the same fix applied to the single-lesson viewer.
  const rawEstimate = todaysLessonNumber(content, currentLessonNumber(total, content.totalWeeks, date ?? centralToday()), weekday);
  const { offsets, setOffset } = useRcaPacingOffsets();
  const n = Math.min(total, Math.max(1, rawEstimate + (offsets[classId] ?? 0)));
  const lesson = content.lessons.find((l) => l.n === n);
  const stale = !isPacingCurrent(content.totalWeeks ?? total);
  const watch = getTeacherWatchFor(classId, n);
  // Membrane finding (2026-12-25, commoncurriculum.com): the existing "Correct it"
  // control already fixes the pointer when it's wrong, but a teacher who's
  // genuinely behind calendar pace still has to notice that on their own. A
  // meaningfully negative offset (not just a 1-lesson rounding fudge) surfaces a
  // concrete catch-up number instead of staying silent about it.
  const currentOffset = offsets[classId] ?? 0;
  const lessonsBehind = currentOffset < 0 ? -currentOffset : 0;
  const showCatchUp = !stale && lessonsBehind >= 2;

  // Previously, fixing a wrong lesson estimate meant leaving this card and
  // opening the class's own detail page (LessonViewer's "Correct it" control)
  // — the one place the persisted pacing offset could be touched. That's the
  // actual mechanism behind "the week ahead is showing me the wrong lesson"
  // (Jacob, 2026-12-02): the correction tool existed, it just wasn't reachable
  // from the page where the wrong content was visible. Surfacing a checkbox
  // right on the card, wired to the SAME /api/rca-pacing offset LessonViewer
  // already uses, makes the fix checkable in place instead of a detour.
  const [confirmed, setConfirmed] = useState(true);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [adjustValue, setAdjustValue] = useState(n);
  function openAdjust() {
    setConfirmed(false);
    setAdjustValue(n);
    setAdjustOpen(true);
  }
  function saveAdjust() {
    setOffset(classId, adjustValue - rawEstimate);
    setConfirmed(true);
    setAdjustOpen(false);
  }
  function cancelAdjust() {
    setConfirmed(true);
    setAdjustOpen(false);
  }

  return (
    <>
      {stale && (
        <p className="text-xs rounded-lg px-2.5 py-1.5 mb-3" style={{ background: "#fbeee0", color: "#8a5a2a" }}>
          Documented pacing has run out — showing the last lesson on file, not necessarily today&apos;s real plan.
        </p>
      )}
      {showCatchUp && (
        <p className="text-xs rounded-lg px-2.5 py-1.5 mb-3" style={{ background: "#eef3ea", color: "#4a6b3a" }}>
          {lessonsBehind} lesson{lessonsBehind === 1 ? "" : "s"} behind the calendar pace — covering one extra
          lesson per class for the next {lessonsBehind} session{lessonsBehind === 1 ? "" : "s"} would catch back up.
        </p>
      )}
      <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#6b8e5a" }}>
          Lesson {n} of {total} — key points
        </p>
        <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer select-none" style={{ color: "#8a9a7c" }}>
          <input
            type="checkbox"
            checked={confirmed}
            onChange={() => (confirmed ? openAdjust() : cancelAdjust())}
            className="w-3.5 h-3.5"
            style={{ accentColor: "#6b8e5a" }}
          />
          This is right
        </label>
      </div>
      {adjustOpen && (
        <div className="flex items-center gap-2 mb-3 text-xs rounded-lg px-2.5 py-2 flex-wrap" style={{ background: "#fbeee0" }}>
          <span style={{ color: "#8a5a2a" }}>Actual lesson:</span>
          <button type="button" onClick={() => setAdjustValue((v) => Math.max(1, v - 1))} className="w-6 h-6 rounded-full font-bold" style={{ background: "#fff", border: "1px solid #d9c4a8", color: "#8a5a2a" }}>
            −
          </button>
          <span className="font-semibold w-6 text-center" style={{ color: "#8a5a2a" }}>{adjustValue}</span>
          <button type="button" onClick={() => setAdjustValue((v) => Math.min(total, v + 1))} className="w-6 h-6 rounded-full font-bold" style={{ background: "#fff", border: "1px solid #d9c4a8", color: "#8a5a2a" }}>
            +
          </button>
          <button type="button" onClick={saveAdjust} className="ml-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: "#8a5a2a", color: "#fff" }}>
            Save — fixes pacing everywhere
          </button>
          <button type="button" onClick={cancelAdjust} className="text-[11px] underline" style={{ color: "#8a5a2a" }}>
            Cancel
          </button>
        </div>
      )}
      {lesson ? (
        <div className="rounded-xl p-3 space-y-2" style={{ background: "#fff", border: "1px solid #e8e4d5" }}>
          {lesson.note && (
            <p className="text-xs font-semibold" style={{ color: "#8a6a45" }}>{lesson.note}</p>
          )}
          {/* Same fix as LessonViewer.tsx: some subjects give every section
              in a lesson the SAME label (real React duplicate-key warning,
              found live 2026-08-24), with the day baked into the text
              itself. Index-based key always; drop the redundant repeated
              label and surface the real day when it's there instead. */}
          {lesson.sections.map((s, i) => {
            const dayMatch = s.text.match(/^([A-Za-z]+)\s+—\s+(.*)$/);
            const allSameLabel = lesson.sections.length > 1 && lesson.sections.every((x) => x.label === lesson.sections[0].label);
            const lineLabel = dayMatch && allSameLabel ? dayMatch[1] : s.label;
            const lineText = dayMatch && allSameLabel ? dayMatch[2] : s.text;
            return (
              <p key={`${i}-${s.label}`} className="text-sm" style={{ color: "#3a4a34" }}>
                <span className="font-semibold" style={{ color: "#33402c" }}>{lineLabel}: </span>
                {lineText}
              </p>
            );
          })}
        </div>
      ) : (
        <p className="text-sm" style={{ color: "#8a9a7c" }}>No lesson content for lesson {n}.</p>
      )}
      {watch && (
        <>
          {/* Previously the lesson's real topic (e.g. "Third Declension,
              Masculine & Feminine") only ever showed up wrapped inside the
              amber "Watch for" caution box — reads as a warning label, not an
              answer to "what am I actually teaching right now." Jacob,
              2026-12-02: he should be able to see what subject/topic he's
              currently on "without having to go to you." Split into its own
              neutral headline so it's legible at a glance, independent of
              whether there's a watch-for caution to show at all. */}
          <p className="text-xs font-semibold mt-2" style={{ color: "#6b8e5a" }}>
            Currently learning: <span style={{ color: "#33402c" }}>{watch.title}</span>
          </p>
          <div className="rounded-xl p-3 mt-1 print:border print:border-solid" style={{ background: "#fdf6ee", border: "1px solid #ecd9bf" }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#a97b3a" }}>
              Watch for
            </p>
            <p className="text-sm" style={{ color: "#6b532b" }}>{watch.watchFor}</p>
          </div>
        </>
      )}
      {/* The actual paradigm chart for whatever's current — same lookup
          TeacherGuide.tsx already uses on the full class detail page, just
          reaching the compact whiteboard-cram cards (/rca/today, /rca/week)
          it never reached before. This is what makes "currently learning"
          concrete instead of a text label: when the lesson pointer advances
          (via the checkbox fix above, or just real calendar time passing),
          this automatically swaps to the new declension/conjugation — no
          manual re-filtering anywhere required. */}
      {classId === "first-form-latin-6" &&
        chartsForLesson(n).map((chart) => <GrammarChart key={chart.id} chart={chart} />)}
    </>
  );
}
