"use client";

// Membrane finding (2026-12-25, Jacob's direct ask): a bite-sized "Today I Learned"
// card feed inside Trivia — pure read-and-learn, no quiz pressure. Tap for the next
// fact, filter by category. Content is the real verified FUN_FACTS bank.

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { FUN_FACTS, FUN_FACT_CATEGORIES, type FunFact } from "@/lib/trivia-fun-facts";
import { generalPalette as p } from "@/components/trivia/palettes";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FunFactsPage() {
  const [category, setCategory] = useState<string>("All");
  const [seenCount, setSeenCount] = useState(1);
  // Shuffle (Math.random) must not run during SSR/first render or the server and client
  // markup diverge → hydration mismatch. Gate on mount so the random order only ever
  // happens client-side.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const pool = useMemo<FunFact[]>(() => {
    const filtered = category === "All" ? FUN_FACTS : FUN_FACTS.filter((f) => f.category === category);
    return mounted ? shuffle(filtered) : filtered;
  }, [category, mounted]);

  const current = pool[(seenCount - 1) % pool.length];

  function next() {
    setSeenCount((n) => n + 1);
  }

  function pickCategory(c: string) {
    setCategory(c);
    setSeenCount(1);
  }

  return (
    <div className={`min-h-screen ${p.pageBg}`}>
      <div className="max-w-xl mx-auto px-6 pt-8 pb-16">
        <Link href="/trivia" className={`inline-block text-xs ${p.mutedText} hover:opacity-80 transition-opacity mb-5`}>
          ← Trivia
        </Link>

        <div className="mb-5">
          <h1 className={`text-2xl font-semibold ${p.heading}`}>Fun Facts</h1>
          <p className={`text-sm mt-1 ${p.mutedText}`}>Something true and surprising. No quiz — just tap for the next one.</p>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {["All", ...FUN_FACT_CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => pickCategory(c)}
              className="text-xs px-2.5 py-1 rounded-full font-medium transition-colors"
              style={{
                background: category === c ? "#ec4899" : "rgba(255,255,255,0.04)",
                color: category === c ? "#fff" : "#e9b8e0",
                border: "1px solid rgba(236,72,153,0.25)",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {current && (
          <div
            className="rounded-2xl p-6 mb-5"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(236,72,153,0.25)", backdropFilter: "blur(16px)" }}
          >
            <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: "#f472b6" }}>{current.category}</p>
            <p className="text-lg font-semibold mb-3 leading-snug" style={{ color: "#fdf4ff" }}>{current.fact}</p>
            <p className="text-sm leading-relaxed" style={{ color: "#e9b8e0cc" }}>{current.detail}</p>
          </div>
        )}

        <button
          onClick={next}
          className="w-full rounded-xl py-3 font-bold transition-all hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, #ec4899, #a855f7)", color: "#fff" }}
        >
          Another one →
        </button>
        <p className={`text-center text-xs mt-3 ${p.mutedText}`}>
          {category === "All" ? FUN_FACTS.length : pool.length} facts {category === "All" ? "" : `in ${category}`}
        </p>
      </div>
    </div>
  );
}
