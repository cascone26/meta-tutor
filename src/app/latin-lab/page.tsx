"use client";

import { useEffect, useMemo, useState } from "react";
import { latinUnits, latinUnitsRoadmap, getLatinUnit } from "@/lib/latin-lab/units";
import UnitReader from "@/components/latin-lab/UnitReader";
import ComprehensionCheck from "@/components/latin-lab/ComprehensionCheck";
import ClozeDrill from "@/components/latin-lab/ClozeDrill";
import VocabReview from "@/components/latin-lab/VocabReview";
import ProgressPanel from "@/components/latin-lab/ProgressPanel";
import ProficiencyTimeline from "@/components/latin-lab/ProficiencyTimeline";
import RcaGrammarReference from "@/components/latin-lab/RcaGrammarReference";
import RcaVocabReference from "@/components/latin-lab/RcaVocabReference";
import { ALL_CHARTS, chartSearchText } from "@/lib/rca-content/latin-grammar-charts";
import {
  latinNouns,
  sumConjugation,
  amoConjugation,
  latinAdjectives,
  latinPrepositions,
  latinNumbers,
  latinSayings,
  type LatinItem,
} from "@/lib/rca-content/latin-core";
import { fuzzyIncludes } from "@/lib/fuzzy-search";

type View = "home" | "read" | "check" | "cloze" | "review" | "progress" | "timeline" | "grammar" | "vocab";
type Section = "unit" | "reference" | "practice";

const SECTION_OF: Record<Exclude<View, "home">, Section> = {
  read: "unit",
  check: "unit",
  cloze: "unit",
  grammar: "reference",
  vocab: "reference",
  review: "practice",
  progress: "practice",
  timeline: "practice",
};
const SECTION_VIEWS: Record<Section, View[]> = {
  unit: ["read", "check", "cloze"],
  reference: ["grammar", "vocab"],
  practice: ["review", "progress", "timeline"],
};
const SECTION_LABEL: Record<Section, string> = { unit: "This Unit", reference: "Reference Library", practice: "Practice & Progress" };
const VIEW_LABEL: Record<View, string> = {
  home: "Latin Lab",
  read: "Read",
  check: "Comprehension",
  cloze: "Cloze Drill",
  review: "Vocab review",
  progress: "Progress",
  timeline: "Timeline",
  grammar: "RCA grammar",
  vocab: "RCA vocab",
};

const ALL_RCA_VOCAB: LatinItem[] = [
  ...latinNouns,
  ...sumConjugation,
  ...amoConjugation,
  ...latinAdjectives,
  ...latinPrepositions,
  ...latinNumbers,
  ...latinSayings,
];

const LAST_UNIT_KEY = "latin-lab-last-unit";

type SearchHit = { kind: "unit" | "grammar" | "vocab"; label: string; sub: string; go: () => void };

type ProgressStats = {
  dueCount: number;
  stats: { new: number; learning: number; review: number; mastered: number };
  totalTracked: number;
  comprehensionAccuracy: { accuracy: number; sampleSize: number };
};

export default function LatinLabPage() {
  const [unitId, setUnitId] = useState(latinUnits[0].id);
  const [view, setView] = useState<View>("home");
  const [grammarSeed, setGrammarSeed] = useState("");
  const [vocabSeed, setVocabSeed] = useState("");
  const [topSearch, setTopSearch] = useState("");
  const [progress, setProgress] = useState<ProgressStats | null>(null);
  const unit = getLatinUnit(unitId)!;

  useEffect(() => {
    const saved = localStorage.getItem(LAST_UNIT_KEY);
    if (saved && getLatinUnit(saved)) setUnitId(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem(LAST_UNIT_KEY, unitId);
  }, [unitId]);

  useEffect(() => {
    fetch("/api/latin-progress")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setProgress({ dueCount: d.due.length, stats: d.stats, totalTracked: d.totalTracked, comprehensionAccuracy: d.comprehensionAccuracy });
      })
      .catch(() => {});
  }, []);

  function openUnit(id: string) {
    setUnitId(id);
    setView("read");
  }

  function goHome() {
    setView("home");
  }

  // One search box across EVERYTHING in Latin Lab — this page's own units/vocab,
  // RCA's grammar paradigm charts, and RCA's vocabulary — so "declensions, vocab,
  // anything" has exactly one place to type instead of hunting through tabs first
  // (Jacob, 2026-12-05). Fuzzy-matched (src/lib/fuzzy-search.ts) so a typo or a
  // related term ("cases" for declension charts) still finds it — "even if im off
  // in the search" (2026-12-05 follow-up).
  const hits = useMemo<SearchHit[]>(() => {
    const q = topSearch.trim();
    if (!q.trim()) return [];
    const out: SearchHit[] = [];
    for (const u of latinUnits) {
      const haystack = [u.title, u.latinTitle, ...u.grammarFocus, ...u.newVocab.flatMap((v) => [v.latin, v.english])].join(" ");
      if (fuzzyIncludes(haystack, q)) {
        out.push({
          kind: "unit",
          label: `${u.title} (${u.latinTitle})`,
          sub: "Latin Lab unit",
          go: () => { openUnit(u.id); setTopSearch(""); },
        });
      }
    }
    for (const c of ALL_CHARTS) {
      if (fuzzyIncludes(chartSearchText(c), q)) {
        out.push({
          kind: "grammar",
          label: c.title,
          sub: "RCA grammar",
          go: () => { setGrammarSeed(q); setView("grammar"); setTopSearch(""); },
        });
      }
    }
    for (const v of ALL_RCA_VOCAB) {
      if (fuzzyIncludes(`${v.latin} ${v.english}`, q)) {
        out.push({
          kind: "vocab",
          label: `${v.latin} — ${v.english}`,
          sub: "RCA vocab",
          go: () => { setVocabSeed(q); setView("vocab"); setTopSearch(""); },
        });
      }
    }
    return out.slice(0, 8);
  }, [topSearch]);

  const section: Section | null = view === "home" ? null : SECTION_OF[view];

  return (
    <div className="max-w-2xl mx-auto px-5 py-6">
      <h1 className="text-2xl font-bold mb-1" style={{ color: "#f0e6d8" }}>Latin Lab</h1>
      <p className="text-sm mb-1" style={{ color: "#a08b73" }}>
        Comprehensible-input method, classical pronunciation — a separate, research-based course from RCA's Latin.
      </p>
      <p className="text-xs mb-4" style={{ color: "#7a6852" }}>
        Adaptive: comprehension checks are AI-generated per attempt and get harder as your accuracy climbs; vocabulary review
        uses FSRS spaced repetition, not a fixed schedule. This gets more accurate the more you use it.
      </p>

      {/* Unified search — always here, whatever view you're in, and jumps straight
          to whichever section/view actually has the match */}
      <div className="relative mb-5">
        <input
          value={topSearch}
          onChange={(e) => setTopSearch(e.target.value)}
          placeholder="Search anything — a declension, a vocab word, a unit topic…"
          className="w-full rounded-lg px-3 py-2.5 text-sm"
          style={{ background: "#241b14", border: "1px solid #3a2d1f", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)", color: "#f0e6d8" }}
        />
        {hits.length > 0 && (
          <div
            className="absolute left-0 right-0 top-full mt-1 z-20 rounded-lg overflow-hidden"
            style={{ background: "#1f1712", border: "1px solid #3a2d1f", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            {hits.map((h, i) => (
              <button
                key={`${h.kind}-${i}`}
                onClick={h.go}
                className="w-full text-left px-3 py-2 flex items-center justify-between gap-2"
                style={{ borderBottom: i === hits.length - 1 ? "none" : "1px solid #2e2419" }}
              >
                <span className="text-sm truncate" style={{ color: "#f0e6d8" }}>{h.label}</span>
                <span className="text-[10px] shrink-0 uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: "#3a2d1f", color: "#c17a3a" }}>
                  {h.sub}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {view === "home" ? (
        <HomeDashboard
          progress={progress}
          currentUnit={unit}
          onContinue={() => openUnit(unitId)}
          onPickUnit={openUnit}
          onOpenView={setView}
        />
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <button onClick={goHome} className="text-sm flex items-center gap-1.5" style={{ color: "#c17a3a" }}>
              ← Latin Lab
            </button>
            {section && (
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#7a6852" }}>
                {SECTION_LABEL[section]}
              </span>
            )}
          </div>

          {section === "unit" && (
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {latinUnits.map((u) => (
                <button
                  key={u.id}
                  onClick={() => openUnit(u.id)}
                  className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: u.id === unitId ? "#c17a3a" : "#241b14",
                    color: u.id === unitId ? "#1a1410" : "#a08b73",
                    border: "1px solid #3a2d1f",
                  }}
                >
                  {u.order}. {u.title}
                </button>
              ))}
            </div>
          )}

          {section && (
            <div className="flex gap-1 mb-5 rounded-lg p-1" style={{ background: "#241b14" }}>
              {SECTION_VIEWS[section].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="flex-1 py-1.5 rounded-md text-xs font-medium"
                  style={{ background: view === v ? "#3a2d1f" : "transparent", color: view === v ? "#f0e6d8" : "#7a6852" }}
                >
                  {VIEW_LABEL[v]}
                </button>
              ))}
            </div>
          )}

          {view === "read" && <UnitReader unit={unit} onStartCheck={() => setView("check")} />}
          {view === "check" && <ComprehensionCheck unit={unit} onDone={() => setView("read")} />}
          {view === "cloze" && <ClozeDrill unit={unit} onDone={() => setView("read")} />}
          {view === "review" && <VocabReview onDone={() => setView("progress")} />}
          {view === "progress" && <ProgressPanel />}
          {view === "timeline" && <ProficiencyTimeline />}
          {view === "grammar" && <RcaGrammarReference initialSearch={grammarSeed} />}
          {view === "vocab" && <RcaVocabReference initialSearch={vocabSeed} />}
        </div>
      )}

      <div className="mt-8 rounded-xl p-4" style={{ background: "#1f1712", border: "1px dashed #3a2d1f" }}>
        <p className="text-xs font-semibold mb-2" style={{ color: "#7a6852" }}>Roadmap — not built yet</p>
        <ul className="text-xs space-y-1" style={{ color: "#6b5a45" }}>
          {latinUnitsRoadmap.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2 px-0.5" style={{ color: "#7a6852" }}>
      {children}
    </p>
  );
}

function HomeDashboard({
  progress,
  currentUnit,
  onContinue,
  onPickUnit,
  onOpenView,
}: {
  progress: ProgressStats | null;
  currentUnit: ReturnType<typeof getLatinUnit>;
  onContinue: () => void;
  onPickUnit: (id: string) => void;
  onOpenView: (v: View) => void;
}) {
  const u = currentUnit!;
  return (
    <div>
      {/* Stat tiles — real numbers from the same FSRS/comprehension data the
          Progress tab reads, not new tracking. */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <StatTile value={progress ? progress.stats.mastered : "—"} label="Mastered" color="#8fc26e" />
        <StatTile value={progress ? progress.dueCount : "—"} label="Due now" color="#c17a3a" />
        <StatTile
          value={progress && progress.comprehensionAccuracy.sampleSize > 0 ? `${Math.round(progress.comprehensionAccuracy.accuracy * 100)}%` : "—"}
          label="Accuracy"
          color="#7ec8e3"
        />
      </div>

      {/* Continue */}
      <div className="mb-6">
        <SectionLabel>Continue</SectionLabel>
        <button
          onClick={onContinue}
          className="w-full text-left rounded-xl p-4 flex items-center justify-between gap-3"
          style={{ background: "#241b14", border: "1px solid #3a2d1f", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          <div className="min-w-0">
            <p className="text-xs mb-1" style={{ color: "#7a6852" }}>Unit {u.order} · {u.latinTitle}</p>
            <p className="text-base font-semibold truncate" style={{ color: "#f0e6d8" }}>{u.title}</p>
            <p className="text-xs mt-1 truncate" style={{ color: "#a08b73" }}>{u.grammarFocus[0]}</p>
          </div>
          <span className="shrink-0 text-sm font-semibold px-3 py-1.5 rounded-lg" style={{ background: "#c17a3a", color: "#1a1410" }}>
            Continue →
          </span>
        </button>
      </div>

      {/* Browse units */}
      <div className="mb-6">
        <SectionLabel>Units ({latinUnits.length})</SectionLabel>
        <div className="flex flex-col gap-1.5">
          {latinUnits.map((unit) => (
            <button
              key={unit.id}
              onClick={() => onPickUnit(unit.id)}
              className="w-full text-left rounded-lg px-3 py-2.5 flex items-center gap-3"
              style={{ background: "#1f1712", border: "1px solid #2e2419", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)" }}
            >
              <span
                className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "#3a2d1f", color: "#c17a3a" }}
              >
                {unit.order}
              </span>
              <div className="min-w-0 flex-1">
                <span className="text-sm font-medium" style={{ color: "#f0e6d8" }}>{unit.title}</span>
                <span className="text-xs ml-2" style={{ color: "#7a6852" }}>{unit.latinTitle}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Reference library */}
      <div className="mb-6">
        <SectionLabel>Reference Library</SectionLabel>
        <div className="grid sm:grid-cols-2 gap-2.5">
          <DashCard
            title="RCA Grammar"
            desc="Declension & conjugation paradigm charts — searchable, organized by family."
            onClick={() => onOpenView("grammar")}
          />
          <DashCard
            title="RCA Vocab"
            desc="Core words & meanings with pronunciation audio."
            onClick={() => onOpenView("vocab")}
          />
        </div>
      </div>

      {/* Practice & progress */}
      <div>
        <SectionLabel>Practice & Progress</SectionLabel>
        <div className="grid sm:grid-cols-3 gap-2.5">
          <DashCard
            title="Vocab Review"
            desc={progress && progress.dueCount > 0 ? `${progress.dueCount} due now` : "Spaced repetition"}
            onClick={() => onOpenView("review")}
          />
          <DashCard title="Progress" desc="Mastery, accuracy, weak spots" onClick={() => onOpenView("progress")} />
          <DashCard title="Timeline" desc="Proficiency over time" onClick={() => onOpenView("timeline")} />
        </div>
      </div>
    </div>
  );
}

function StatTile({ value, label, color }: { value: string | number; label: string; color: string }) {
  return (
    <div className="rounded-xl p-3 text-center" style={{ background: "#1f1712", border: "1px solid #2e2419", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)" }}>
      <p className="text-xl font-bold" style={{ color }}>{value}</p>
      <p className="text-[11px] mt-0.5" style={{ color: "#7a6852" }}>{label}</p>
    </div>
  );
}

function DashCard({ title, desc, onClick }: { title: string; desc: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-left rounded-xl p-3.5" style={{ background: "#1f1712", border: "1px solid #2e2419", boxShadow: "0 5px 18px -9px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)" }}>
      <p className="text-sm font-semibold mb-1" style={{ color: "#f0e6d8" }}>{title}</p>
      <p className="text-xs" style={{ color: "#a08b73" }}>{desc}</p>
    </button>
  );
}
