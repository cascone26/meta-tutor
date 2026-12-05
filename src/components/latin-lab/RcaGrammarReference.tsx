"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ALL_CHARTS,
  familyOf,
  FAMILY_LABELS,
  FAMILY_ORDER,
  SECTION_FAMILIES,
  chartSearchText,
  chartsForLesson,
  type ChartFamily,
} from "@/lib/rca-content/latin-grammar-charts";
import RcaGrammarChart from "./RcaGrammarChart";
import { fuzzyIncludes } from "@/lib/fuzzy-search";
import { rcaContent } from "@/lib/rca-content";
import { todaysLessonNumber } from "@/lib/rca-content/types";
import { currentLessonNumber, nextTeachingDate, centralToday } from "@/lib/rca";
import { useRcaPacingOffsets } from "@/lib/rca-pacing-client";

// RCA's First Form Latin paradigm reference, surfaced inside Latin Lab too (Jacob,
// 2026-11-11: "input any rca latin stuff into the normal latin mt section") — kept clearly
// labeled as a separate course's content (ecclesiastical pronunciation, Memoria Press's
// 6th-grade sequence) rather than silently merged into Latin Lab's own classical-
// pronunciation narrative units, per units.ts's own documented distinction.
//
// Reorganized into real sections + a text search (Jacob, 2026-12-03: the old
// flat ~29-chart list behind category/family pills alone "needs to be way
// more organized! and better sections and searches") — same structure as the
// light-themed GrammarReferenceBrowser (components/rca/), just reskinned for
// Latin Lab's dark palette per this file's own long-standing convention.
export default function RcaGrammarReference({ initialSearch }: { initialSearch?: string } = {}) {
  const [search, setSearch] = useState(initialSearch ?? "");
  useEffect(() => {
    if (initialSearch !== undefined) setSearch(initialSearch);
  }, [initialSearch]);
  const q = search.trim().toLowerCase();

  // Which family(s) the real lesson pointer says RCA is on RIGHT NOW — same
  // pacing math (estimate + persisted offset) PacedLesson/LessonViewer use,
  // via the same chartsForLesson() lookup TeacherGuide.tsx already relies on.
  // Before this, "what are we on" meant manually clicking through family
  // filters to find it; Jacob (2026-12-02): he should be able to see the
  // current topic "without having to go to you."
  const content = rcaContent["first-form-latin-6"];
  const { offsets, loaded: offsetsLoaded } = useRcaPacingOffsets();
  const currentFamilies = useMemo(() => {
    if (!content) return new Set<ChartFamily>();
    const total = content.lessons.length;
    const referenceDate = nextTeachingDate() ?? centralToday();
    const weekday = referenceDate.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
    const rawEstimate = todaysLessonNumber(content, currentLessonNumber(total, content.totalWeeks, referenceDate), weekday);
    const n = Math.min(total, Math.max(1, rawEstimate + (offsets["first-form-latin-6"] ?? 0)));
    return new Set(chartsForLesson(n).map((c) => familyOf(c)));
  }, [content, offsets]);

  const sections = useMemo(() => {
    return SECTION_FAMILIES.map((sec) => {
      const groups = sec.families
        .map((f) => ({
          family: f,
          label: FAMILY_LABELS[f],
          charts: ALL_CHARTS.filter((c) => familyOf(c) === f && (!q || fuzzyIncludes(chartSearchText(c), q))),
        }))
        .filter((g) => g.charts.length > 0);
      return { label: sec.label, groups };
    }).filter((s) => s.groups.length > 0);
  }, [q]);

  function jumpTo(family: ChartFamily) {
    setSearch("");
    document.getElementById(`latin-lab-fam-${family}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <div className="rounded-xl p-3 mb-4" style={{ background: "#1f1712", border: "1px dashed #3a2d1f" }}>
        <p className="text-xs" style={{ color: "#a08b73" }}>
          From RCA&apos;s First Form Latin (ecclesiastical pronunciation, Memoria Press&apos;s 6th-grade
          sequence) — a separate course from this page&apos;s own units above, surfaced here so it&apos;s
          all in one place.
        </p>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search a word, case, or tense — “ablative,” “mensa,” “amābam”…"
        className="w-full rounded-lg px-3 py-2 text-sm mb-3"
        style={{ background: "#1f1712", border: "1px solid #3a2d1f", color: "#f0e6d8" }}
      />

      {!q && (
        <div className="flex flex-wrap gap-2 mb-5">
          {FAMILY_ORDER.map((f) => {
            const isNow = offsetsLoaded && currentFamilies.has(f);
            return (
              <button
                key={f}
                onClick={() => jumpTo(f)}
                className="rounded-full px-2.5 py-1 text-xs font-medium transition inline-flex items-center gap-1"
                style={{ background: "#241b14", color: "#a08b73", border: isNow ? "1px solid #6b8e5a" : "1px solid #3a2d1f" }}
              >
                {FAMILY_LABELS[f].split("—")[0].trim()}
                {isNow && (
                  <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#2f3a24", color: "#9bb87a" }}>
                    Now
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {sections.length === 0 ? (
        <p className="text-sm" style={{ color: "#7a6852" }}>No charts match &quot;{search}&quot;.</p>
      ) : (
        sections.map((sec) => (
          <div key={sec.label} className="mb-7">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1.5" style={{ color: "#c17a3a", borderBottom: "1px solid #3a2d1f" }}>
              {sec.label}
            </h2>
            {sec.groups.map((g) => (
              <div key={g.family} id={`latin-lab-fam-${g.family}`} className="mb-5 scroll-mt-20">
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: "#f0e6d8" }}>
                  {g.label}
                  {offsetsLoaded && currentFamilies.has(g.family) && (
                    <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#2f3a24", color: "#9bb87a" }}>
                      Now
                    </span>
                  )}
                </h3>
                {g.charts.map((chart) => (
                  <RcaGrammarChart key={chart.id} chart={chart} />
                ))}
              </div>
            ))}
          </div>
        ))
      )}

      <a
        href="/rca/first-form-latin-6/drill"
        className="flex items-center justify-between rounded-xl px-4 py-3 mt-2 transition-transform hover:scale-[1.01]"
        style={{ background: "#c17a3a", color: "#1a1410" }}
      >
        <span className="text-sm font-semibold">Practice these forms in the FF Latin drill</span>
        <span aria-hidden>→</span>
      </a>
    </div>
  );
}
