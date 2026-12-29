"use client";

// Mythology deep-dive subject (Jacob's ask, 2026-12-25) — spun out of Trivia's
// mythology category into its own browse-and-read subject. Filter by pantheon and
// kind, expand any entry for the full write-up. Content is the real MYTH_ENTRIES bank.

import { useState, useMemo } from "react";
import Link from "next/link";
import { MYTH_ENTRIES, PANTHEONS, type Pantheon, type MythEntry } from "@/lib/mythology/content";

const KIND_LABEL: Record<string, string> = { deity: "Deity", story: "Story", concept: "Concept" };
const PANTHEON_ACCENT: Record<Pantheon, string> = { Greek: "#c9a24d", Norse: "#6fa8d4", Egyptian: "#d4915a" };

export default function MythologyPage() {
  const [pantheon, setPantheon] = useState<Pantheon | "All">("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const entries = useMemo<MythEntry[]>(
    () => (pantheon === "All" ? MYTH_ENTRIES : MYTH_ENTRIES.filter((e) => e.pantheon === pantheon)),
    [pantheon]
  );

  return (
    <div style={{ minHeight: "100dvh", background: "radial-gradient(ellipse 115% 70% at 50% -8%, rgba(154,123,192,0.20), transparent 56%), radial-gradient(ellipse 80% 50% at 90% 108%, rgba(201,162,77,0.10), transparent 60%), linear-gradient(180deg, #181022 0%, #0d0815 100%)" }}>
      <div className="max-w-2xl mx-auto px-5 py-8">
        <Link href="/" className="inline-block text-xs mb-5" style={{ color: "#b89ad8" }}>← Hub</Link>
        <h1 className="text-2xl font-bold mb-1" style={{ color: "#f0e6ff" }}>Mythology</h1>
        <p className="text-sm mb-6" style={{ color: "#9a8bb5" }}>
          The gods, the stories, and the ideas behind them — Greek, Norse, and Egyptian. Tap any entry to read the full account.
        </p>

        <div className="flex gap-2 mb-6 flex-wrap">
          {(["All", ...PANTHEONS] as const).map((pn) => (
            <button
              key={pn}
              onClick={() => { setPantheon(pn); setExpanded(null); }}
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{
                background: pantheon === pn ? "#9a7bc0" : "#1f1830",
                color: pantheon === pn ? "#fff" : "#9a8bb5",
                border: "1px solid #332a45",
              }}
            >
              {pn}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {entries.map((e) => {
            const isOpen = expanded === e.id;
            const accent = PANTHEON_ACCENT[e.pantheon];
            return (
              <div key={e.id} className="rounded-xl overflow-hidden" style={{ background: "linear-gradient(160deg, #241a3a, #170e26)", border: "1px solid #3a2f52", boxShadow: "0 6px 22px -10px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)" }}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpanded(isOpen ? null : e.id)}
                  onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && setExpanded(isOpen ? null : e.id)}
                  className="w-full cursor-pointer px-4 py-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-sm" style={{ color: "#f0e6ff" }}>{e.title}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded-full" style={{ background: `${accent}22`, color: accent }}>
                        {e.pantheon} · {KIND_LABEL[e.kind]}
                      </span>
                      <span className="text-xs" style={{ color: "#6a5d85" }}>{isOpen ? "▾" : "▸"}</span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "#9a8bb5" }}>{e.summary}</p>
                </div>

                {isOpen && (
                  <div className="px-4 pb-4 space-y-3" style={{ borderTop: "1px solid #332a45" }}>
                    <div className="space-y-2 pt-3">
                      {e.body.map((para, i) => (
                        <p key={i} className="text-sm leading-relaxed" style={{ color: "#d8cdec" }}>{para}</p>
                      ))}
                    </div>
                    {e.keyFigures.length > 0 && (
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: "#6a5d85" }}>Key figures</p>
                        <p className="text-xs" style={{ color: "#9a8bb5" }}>{e.keyFigures.join(" · ")}</p>
                      </div>
                    )}
                    {e.themes.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {e.themes.map((t) => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: "#2a2140", color: "#b89ad8" }}>{t}</span>
                        ))}
                      </div>
                    )}
                    <div className="rounded-lg p-3" style={{ background: `${accent}14`, border: `1px solid ${accent}33` }}>
                      <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: accent }}>Did you know</p>
                      <p className="text-xs leading-relaxed" style={{ color: "#d8cdec" }}>{e.didYouKnow}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
