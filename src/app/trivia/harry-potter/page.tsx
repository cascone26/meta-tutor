"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { hpPalette } from "@/components/trivia/palettes";

interface HPStats {
  answered: number;
  correct: number;
}

export default function HarryPotterHub() {
  const [stats, setStats] = useState<HPStats>({ answered: 0, correct: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/trivia-progress");
        if (res.ok) {
          const data = await res.json();
          const row = (data.categoryStats || []).find(
            (s: { category: string }) => s.category === "harry-potter"
          );
          if (row) setStats({ answered: row.answered, correct: row.correct });
        }
      } catch (e) {
        console.error("Failed to load Harry Potter stats:", e);
      }
      setMounted(true);
    };
    load();
  }, []);

  const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  return (
    <div className={`min-h-screen ${hpPalette.pageBg} ${hpPalette.font}`}>
      {/* corner glow flourishes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-red-800/15 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-6 pt-8 pb-16">
        <Link href="/trivia" className={`inline-block text-xs ${hpPalette.mutedText} hover:opacity-80 transition-opacity`}>
          ← Trivia
        </Link>

        <div className="text-center mt-6 mb-8">
          <div className="text-4xl mb-3">🪄</div>
          <h1 className={`text-4xl font-semibold tracking-wide ${hpPalette.heading}`}>
            Harry Potter Trivia
          </h1>
          <p className={`text-sm mt-2 ${hpPalette.mutedText}`}>
            120 deep-cut questions. Real canon, not &ldquo;name the four houses.&rdquo;
          </p>

          <div className="flex items-center justify-center gap-3 my-6">
            <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-amber-400/40" />
            <span className="text-amber-300 text-lg">⚡</span>
            <span className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-amber-400/40" />
          </div>

          <div className={`flex flex-wrap justify-center gap-2 text-xs ${hpPalette.mutedText}`}>
            <span className={`px-3 py-1 rounded-full ${hpPalette.cardBg} ${hpPalette.cardBorder}`}>📜 Horcruxes &amp; Hallows</span>
            <span className={`px-3 py-1 rounded-full ${hpPalette.cardBg} ${hpPalette.cardBorder}`}>🐍 Books + films</span>
            <span className={`px-3 py-1 rounded-full ${hpPalette.cardBg} ${hpPalette.cardBorder}`}>🏆 Easy → Hard</span>
          </div>
        </div>

        {/* Quick stats */}
        {mounted && (
          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className={`rounded-2xl p-4 text-center ${hpPalette.cardBg} ${hpPalette.cardBorder}`}>
              <p className={`text-2xl font-bold ${hpPalette.heading}`}>{stats.answered}</p>
              <p className={`text-xs mt-1 ${hpPalette.mutedText}`}>Questions Answered</p>
            </div>
            <div className={`rounded-2xl p-4 text-center ${hpPalette.cardBg} ${hpPalette.cardBorder}`}>
              <p className={`text-2xl font-bold ${hpPalette.heading}`}>{accuracy}%</p>
              <p className={`text-xs mt-1 ${hpPalette.mutedText}`}>Accuracy</p>
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link
            href="/trivia/harry-potter/play"
            className={`rounded-2xl p-5 text-center font-bold transition-all hover:-translate-y-0.5 ${hpPalette.primaryBtn}`}
          >
            🪄 Play Quiz
          </Link>
          <Link
            href="/trivia/harry-potter/daily"
            className={`rounded-2xl p-5 text-center font-bold transition-all hover:-translate-y-0.5 ${hpPalette.secondaryBtn}`}
          >
            ⚡ Daily 5
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <Link
            href="/trivia/review"
            className={`rounded-xl p-3 text-center text-sm transition-all hover:-translate-y-0.5 ${hpPalette.secondaryBtn}`}
          >
            Review Deck
          </Link>
          <Link
            href="/trivia/stats"
            className={`rounded-xl p-3 text-center text-sm transition-all hover:-translate-y-0.5 ${hpPalette.secondaryBtn}`}
          >
            Full Stats
          </Link>
        </div>

        <p className={`text-center text-xs ${hpPalette.mutedText}`}>
          Review Deck and Full Stats are shared across every trivia pack.
        </p>
      </div>
    </div>
  );
}
