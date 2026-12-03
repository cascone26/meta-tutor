"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import GrammarChart from "@/components/rca/GrammarChart";
import { rcaContent } from "@/lib/rca-content";
import { todaysLessonNumber } from "@/lib/rca-content/types";
import { currentLessonNumber, nextTeachingDate, centralToday } from "@/lib/rca";
import { useRcaPacingOffsets } from "@/lib/rca-pacing-client";

// Every First Form Latin paradigm, organized and searchable (Jacob,
// 2026-12-03: the old flat list of ~29 charts behind a few filter pills
// "needs to be way more organized! and better sections and searches", and
// should live "in this part of the website" — i.e. inside the class page's
// own Practice Hub tabs, not just a disconnected link-out page). One real
// component now backs both: PracticeHub's "Grammar reference" tab and the
// standalone /rca/first-form-latin-6/charts page (kept for the drill page's
// existing link + anyone with it bookmarked).
export default function GrammarReferenceBrowser() {
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();

  // Same pacing math as PacedLesson/LessonViewer — which family(s) the real
  // lesson pointer says First Form Latin is on RIGHT NOW, so the browser can
  // badge it instead of making Jacob hunt for "what are we on."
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
          charts: ALL_CHARTS.filter((c) => familyOf(c) === f && (!q || chartSearchText(c).includes(q))),
        }))
        .filter((g) => g.charts.length > 0);
      return { label: sec.label, groups };
    }).filter((s) => s.groups.length > 0);
  }, [q]);

  const totalMatches = sections.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.charts.length, 0), 0);

  function jumpTo(family: ChartFamily) {
    setSearch("");
    document.getElementById(`gram-fam-${family}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <div className="relative mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a word, case, or tense — “ablative,” “mensa,” “amābam”…"
          className="w-full rounded-xl px-4 py-2.5 text-sm"
          style={{ border: "1px solid #cdd8c4", background: "#fff", color: "#33402c" }}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold"
            style={{ color: "#8a9a7c" }}
          >
            Clear
          </button>
        )}
      </div>

      {!q && (
        <div className="flex flex-wrap gap-2 mb-6">
          {FAMILY_ORDER.map((f) => {
            const isNow = offsetsLoaded && currentFamilies.has(f);
            return (
              <button
                key={f}
                onClick={() => jumpTo(f)}
                className="rounded-full px-2.5 py-1 text-xs font-medium transition inline-flex items-center gap-1"
                style={{ background: "#f4f7ee", color: "#5c6b52", border: isNow ? "1px solid #6b8e5a" : "1px solid #e6e0d0" }}
              >
                {FAMILY_LABELS[f].split("—")[0].trim()}
                {isNow && (
                  <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#6b8e5a", color: "#fff" }}>
                    Now
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {sections.length === 0 ? (
        <div className="rounded-2xl p-5 text-center" style={{ background: "rgba(107,142,90,0.1)", border: "1px solid #d9e4d3" }}>
          <p className="text-sm" style={{ color: "#4a6b3a" }}>No charts match &quot;{search}&quot;.</p>
        </div>
      ) : (
        <>
          {q && (
            <p className="text-xs mb-4" style={{ color: "#8a9a7c" }}>
              {totalMatches} chart{totalMatches === 1 ? "" : "s"} match &quot;{search}&quot;
            </p>
          )}
          {sections.map((sec) => (
            <div key={sec.label} className="mb-8">
              <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1.5" style={{ color: "#4a6b3a", borderBottom: "1px solid #d9e4d3" }}>
                {sec.label}
              </h2>
              {sec.groups.map((g) => (
                <div key={g.family} id={`gram-fam-${g.family}`} className="mb-6 scroll-mt-20">
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: "#33402c" }}>
                    {g.label}
                    {offsetsLoaded && currentFamilies.has(g.family) && (
                      <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#6b8e5a", color: "#fff" }}>
                        Now
                      </span>
                    )}
                  </h3>
                  {g.charts.map((chart) => (
                    <GrammarChart key={chart.id} chart={chart} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </>
      )}

      <Link
        href="/rca/first-form-latin-6/drill"
        className="flex items-center justify-between rounded-2xl px-4 py-3 mt-2 transition-transform hover:scale-[1.01]"
        style={{ background: "#6b8e5a", color: "#fff" }}
      >
        <span className="text-sm font-semibold">Practice these forms in the drill</span>
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
