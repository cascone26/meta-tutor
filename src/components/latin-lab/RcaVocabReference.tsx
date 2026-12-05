"use client";

import { useEffect, useMemo, useState } from "react";
import {
  latinNouns,
  sumConjugation,
  amoConjugation,
  latinAdjectives,
  latinPrepositions,
  latinNumbers,
  latinSayings,
  pronunciationRules,
  type LatinItem,
} from "@/lib/rca-content/latin-core";
import { slugify } from "@/lib/audio-slug";

// RCA's actual vocabulary (word + meaning), as opposed to RcaGrammarReference's
// paradigm CHARTS (declension/conjugation endings) — the piece Jacob flagged as
// still missing from Latin Lab (2026-12-05: "all the rca stuff... declensions,
// vocab, anything"). Same reskinned-dark-palette convention as
// RcaGrammarReference/RcaGrammarChart, same "surfaced here, kept clearly a
// separate course" framing.
type Section = { label: string; items: LatinItem[] };

const SECTIONS: Section[] = [
  { label: "Nouns (1st declension)", items: latinNouns },
  { label: "Sum — to be", items: sumConjugation },
  { label: "Amō — to love", items: amoConjugation },
  { label: "Adjectives", items: latinAdjectives },
  { label: "Prepositions", items: latinPrepositions },
  { label: "Numbers", items: latinNumbers },
  { label: "Sayings", items: latinSayings },
];

function playable(latin: string): boolean {
  return !latin.includes(",") && !latin.includes(" ");
}

function play(latin: string) {
  new Audio(`/audio/latin/${slugify(latin)}.mp3`).play().catch(() => {});
}

export default function RcaVocabReference({ initialSearch }: { initialSearch?: string } = {}) {
  const [search, setSearch] = useState(initialSearch ?? "");
  useEffect(() => {
    if (initialSearch !== undefined) setSearch(initialSearch);
  }, [initialSearch]);
  const q = search.trim().toLowerCase();

  const sections = useMemo(() => {
    return SECTIONS.map((sec) => ({
      label: sec.label,
      items: sec.items.filter(
        (it) => !q || it.latin.toLowerCase().includes(q) || it.english.toLowerCase().includes(q) || it.note?.toLowerCase().includes(q)
      ),
    })).filter((s) => s.items.length > 0);
  }, [q]);

  const pronunciationMatches = useMemo(
    () => (q ? pronunciationRules.filter((r) => r.letter.toLowerCase().includes(q) || r.example.toLowerCase().includes(q)) : []),
    [q]
  );

  return (
    <div>
      <div className="rounded-xl p-3 mb-4" style={{ background: "#1f1712", border: "1px dashed #3a2d1f" }}>
        <p className="text-xs" style={{ color: "#a08b73" }}>
          RCA&apos;s First Form Latin core vocabulary (ecclesiastical pronunciation) — words and meanings,
          not the grammar paradigms (those live in the RCA grammar tab). Tap{" "}
          <span style={{ color: "#c17a3a" }}>▶</span> to hear it spoken.
        </p>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search a word or meaning — “puella,” “farmer,” “love”…"
        className="w-full rounded-lg px-3 py-2 text-sm mb-3"
        style={{ background: "#1f1712", border: "1px solid #3a2d1f", color: "#f0e6d8" }}
      />

      {sections.length === 0 && pronunciationMatches.length === 0 ? (
        <p className="text-sm" style={{ color: "#7a6852" }}>No vocabulary matches &quot;{search}&quot;.</p>
      ) : (
        sections.map((sec) => (
          <div key={sec.label} className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-2 pb-1.5" style={{ color: "#c17a3a", borderBottom: "1px solid #3a2d1f" }}>
              {sec.label}
            </h3>
            <div className="flex flex-col gap-1.5">
              {sec.items.map((it, i) => (
                <div
                  key={`${it.latin}-${i}`}
                  className="flex items-center justify-between gap-3 rounded-lg px-3 py-2"
                  style={{ background: "#241b14", border: "1px solid #2e2419" }}
                >
                  <div className="min-w-0">
                    <span className="text-sm font-semibold" style={{ color: "#f0e6d8" }}>{it.latin}</span>
                    <span className="text-sm ml-2" style={{ color: "#a08b73" }}>— {it.english}</span>
                    {it.note && <div className="text-xs mt-0.5" style={{ color: "#7a6852" }}>{it.note}</div>}
                  </div>
                  {playable(it.latin) && (
                    <button
                      onClick={() => play(it.latin)}
                      aria-label={`Play pronunciation of ${it.latin}`}
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs"
                      style={{ background: "#3a2d1f", color: "#c17a3a" }}
                    >
                      ▶
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {pronunciationMatches.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-2 pb-1.5" style={{ color: "#c17a3a", borderBottom: "1px solid #3a2d1f" }}>
            Pronunciation rules
          </h3>
          <div className="flex flex-col gap-1.5">
            {pronunciationMatches.map((r) => (
              <div key={r.letter} className="rounded-lg px-3 py-2" style={{ background: "#241b14", border: "1px solid #2e2419" }}>
                <span className="text-sm font-semibold" style={{ color: "#f0e6d8" }}>{r.letter}</span>
                <div className="text-xs mt-0.5" style={{ color: "#a08b73" }}>{r.ecclesiastical}</div>
                <div className="text-xs mt-0.5" style={{ color: "#7a6852" }}>{r.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
