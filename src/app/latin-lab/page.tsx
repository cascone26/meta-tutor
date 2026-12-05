"use client";

import { useMemo, useState } from "react";
import { latinUnits, latinUnitsRoadmap, getLatinUnit } from "@/lib/latin-lab/units";
import UnitReader from "@/components/latin-lab/UnitReader";
import ComprehensionCheck from "@/components/latin-lab/ComprehensionCheck";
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

type View = "read" | "check" | "review" | "progress" | "timeline" | "grammar" | "vocab";

const ALL_RCA_VOCAB: LatinItem[] = [
  ...latinNouns,
  ...sumConjugation,
  ...amoConjugation,
  ...latinAdjectives,
  ...latinPrepositions,
  ...latinNumbers,
  ...latinSayings,
];

type SearchHit = { kind: "unit" | "grammar" | "vocab"; label: string; sub: string; go: () => void };

export default function LatinLabPage() {
  const [unitId, setUnitId] = useState(latinUnits[0].id);
  const [view, setView] = useState<View>("read");
  const [grammarSeed, setGrammarSeed] = useState("");
  const [vocabSeed, setVocabSeed] = useState("");
  const [topSearch, setTopSearch] = useState("");
  const unit = getLatinUnit(unitId)!;

  // One search box across EVERYTHING in Latin Lab — this page's own units/vocab,
  // RCA's grammar paradigm charts, and RCA's vocabulary — so "declensions,
  // vocab, anything" has exactly one place to type instead of hunting through
  // tabs first (Jacob, 2026-12-05).
  const hits = useMemo<SearchHit[]>(() => {
    const q = topSearch.trim().toLowerCase();
    if (!q) return [];
    const out: SearchHit[] = [];
    for (const u of latinUnits) {
      const vocabHit = u.newVocab.some((v) => v.latin.toLowerCase().includes(q) || v.english.toLowerCase().includes(q));
      if (u.title.toLowerCase().includes(q) || u.latinTitle.toLowerCase().includes(q) || u.grammarFocus.some((g) => g.toLowerCase().includes(q)) || vocabHit) {
        out.push({
          kind: "unit",
          label: `${u.title} (${u.latinTitle})`,
          sub: "Latin Lab unit",
          go: () => { setUnitId(u.id); setView("read"); setTopSearch(""); },
        });
      }
    }
    for (const c of ALL_CHARTS) {
      if (chartSearchText(c).includes(q)) {
        out.push({
          kind: "grammar",
          label: c.title,
          sub: "RCA grammar",
          go: () => { setGrammarSeed(topSearch); setView("grammar"); setTopSearch(""); },
        });
      }
    }
    for (const v of ALL_RCA_VOCAB) {
      if (v.latin.toLowerCase().includes(q) || v.english.toLowerCase().includes(q)) {
        out.push({
          kind: "vocab",
          label: `${v.latin} — ${v.english}`,
          sub: "RCA vocab",
          go: () => { setVocabSeed(topSearch); setView("vocab"); setTopSearch(""); },
        });
      }
    }
    return out.slice(0, 8);
  }, [topSearch]);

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

      {/* Unified search — jumps to whatever tab/unit actually has the match */}
      <div className="relative mb-5">
        <input
          value={topSearch}
          onChange={(e) => setTopSearch(e.target.value)}
          placeholder="Search anything — a declension, a vocab word, a unit topic…"
          className="w-full rounded-lg px-3 py-2.5 text-sm"
          style={{ background: "#241b14", border: "1px solid #3a2d1f", color: "#f0e6d8" }}
        />
        {hits.length > 0 && (
          <div
            className="absolute left-0 right-0 top-full mt-1 z-20 rounded-lg overflow-hidden"
            style={{ background: "#1f1712", border: "1px solid #3a2d1f" }}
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

      {/* Unit picker */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {latinUnits.map((u) => (
          <button
            key={u.id}
            onClick={() => { setUnitId(u.id); setView("read"); }}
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

      {/* View tabs */}
      <div className="flex gap-1 mb-5 rounded-lg p-1 flex-wrap" style={{ background: "#241b14" }}>
        {(["read", "check", "review", "progress", "timeline", "grammar", "vocab"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className="flex-1 py-1.5 rounded-md text-xs font-medium capitalize"
            style={{ background: view === v ? "#3a2d1f" : "transparent", color: view === v ? "#f0e6d8" : "#7a6852" }}
          >
            {v === "check" ? "Comprehension" : v === "review" ? "Vocab review" : v === "grammar" ? "RCA grammar" : v === "vocab" ? "RCA vocab" : v}
          </button>
        ))}
      </div>

      {view === "read" && <UnitReader unit={unit} onStartCheck={() => setView("check")} />}
      {view === "check" && <ComprehensionCheck unit={unit} onDone={() => setView("read")} />}
      {view === "review" && <VocabReview onDone={() => setView("progress")} />}
      {view === "progress" && <ProgressPanel />}
      {view === "timeline" && <ProficiencyTimeline />}
      {view === "grammar" && <RcaGrammarReference initialSearch={grammarSeed} />}
      {view === "vocab" && <RcaVocabReference initialSearch={vocabSeed} />}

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
