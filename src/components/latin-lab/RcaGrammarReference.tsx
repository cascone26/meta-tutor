"use client";

import { useMemo, useState } from "react";
import {
  ALL_CHARTS,
  familyOf,
  FAMILY_LABELS,
  FAMILY_ORDER,
  chartsForLesson,
  type GrammarChart as GrammarChartType,
} from "@/lib/rca-content/latin-grammar-charts";
import RcaGrammarChart from "./RcaGrammarChart";
import { rcaContent } from "@/lib/rca-content";
import { todaysLessonNumber } from "@/lib/rca-content/types";
import { currentLessonNumber, nextTeachingDate, centralToday } from "@/lib/rca";
import { useRcaPacingOffsets } from "@/lib/rca-pacing-client";

type Category = "all" | GrammarChartType["kind"];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "verb", label: "Verbs" },
  { id: "noun", label: "Nouns" },
  { id: "adjective", label: "Adjectives" },
  { id: "principal-parts", label: "Principal parts" },
  { id: "numbers", label: "Numbers" },
];

// RCA's First Form Latin paradigm reference, surfaced inside Latin Lab too (Jacob,
// 2026-11-11: "input any rca latin stuff into the normal latin mt section") — kept clearly
// labeled as a separate course's content (ecclesiastical pronunciation, Memoria Press's
// 6th-grade sequence) rather than silently merged into Latin Lab's own classical-
// pronunciation narrative units, per units.ts's own documented distinction.
export default function RcaGrammarReference() {
  const [category, setCategory] = useState<Category>("all");
  const [family, setFamily] = useState<string>("all");
  // Whether Jacob has touched a filter himself — once he has, this stops
  // auto-picking a family out from under him.
  const [userPickedFamily, setUserPickedFamily] = useState(false);

  // Which family(s) the real lesson pointer says RCA is on RIGHT NOW — same
  // pacing math (estimate + persisted offset) PacedLesson/LessonViewer use,
  // via the same chartsForLesson() lookup TeacherGuide.tsx already relies on.
  // Before this, "what are we on" meant manually clicking through family
  // filters to find it; Jacob (2026-12-02): he should be able to see the
  // current topic "without having to go to you."
  const content = rcaContent["first-form-latin-6"];
  const { offsets, loaded: offsetsLoaded } = useRcaPacingOffsets();
  const currentFamilies = useMemo(() => {
    if (!content) return new Set<string>();
    const total = content.lessons.length;
    const referenceDate = nextTeachingDate() ?? centralToday();
    const weekday = referenceDate.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
    const rawEstimate = todaysLessonNumber(content, currentLessonNumber(total, content.totalWeeks, referenceDate), weekday);
    const n = Math.min(total, Math.max(1, rawEstimate + (offsets["first-form-latin-6"] ?? 0)));
    return new Set(chartsForLesson(n).map((c) => familyOf(c)));
  }, [content, offsets]);

  // Derived at render time, not via an effect+setState (which would just
  // cascade a render for no benefit here) — auto-picked only once, only if
  // Jacob hasn't already touched a filter himself, and only when it's
  // unambiguous (exactly one current family). Several lessons list multiple
  // families at once (review weeks), where guessing one and hiding the
  // others would be worse than just showing all.
  const effectiveFamily =
    !userPickedFamily && offsetsLoaded && currentFamilies.size === 1 ? [...currentFamilies][0] : family;

  const families = useMemo(() => {
    const present = new Set(ALL_CHARTS.map((c) => familyOf(c)));
    return FAMILY_ORDER.filter((f) => present.has(f));
  }, []);

  const charts = useMemo(() => {
    return ALL_CHARTS.filter((c) => {
      if (category !== "all" && c.kind !== category) return false;
      if (effectiveFamily !== "all" && familyOf(c) !== effectiveFamily) return false;
      return true;
    });
  }, [category, effectiveFamily]);

  function pickCategory(c: Category) {
    setUserPickedFamily(true);
    setCategory(c);
    setFamily("all");
  }

  function pickFamily(f: string) {
    setUserPickedFamily(true);
    setFamily(f);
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

      <div className="flex flex-wrap gap-2 mb-3">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => pickCategory(c.id)}
            className="rounded-lg px-3 py-1.5 text-xs font-semibold transition"
            style={{
              background: category === c.id ? "#c17a3a" : "#241b14",
              color: category === c.id ? "#1a1410" : "#a08b73",
              border: "1px solid #3a2d1f",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        <FamilyBtn active={effectiveFamily === "all"} onClick={() => pickFamily("all")}>Any word</FamilyBtn>
        {families.map((f) => (
          <FamilyBtn key={f} active={effectiveFamily === f} current={currentFamilies.has(f)} onClick={() => pickFamily(f)}>
            {FAMILY_LABELS[f].split("—")[0].trim()}
          </FamilyBtn>
        ))}
      </div>

      {charts.length === 0 ? (
        <p className="text-sm" style={{ color: "#7a6852" }}>No charts match that filter combination.</p>
      ) : (
        charts.map((chart) => <RcaGrammarChart key={chart.id} chart={chart} />)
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

function FamilyBtn({
  active,
  current,
  onClick,
  children,
}: {
  active: boolean;
  current?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full px-2.5 py-1 text-xs font-medium transition inline-flex items-center gap-1"
      style={{
        background: active ? "#c17a3a" : "#241b14",
        color: active ? "#1a1410" : "#a08b73",
        border: current ? "1px solid #6b8e5a" : "1px solid #3a2d1f",
      }}
    >
      {children}
      {current && (
        <span
          className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full"
          style={{ background: active ? "#1a1410" : "#2f3a24", color: active ? "#9bb87a" : "#9bb87a" }}
        >
          Now
        </span>
      )}
    </button>
  );
}
