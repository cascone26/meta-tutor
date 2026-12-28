"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TriviaPalette } from "./palettes";

interface PackStats {
  answered: number;
  correct: number;
}

export interface PackHubProps {
  palette: TriviaPalette;
  /** The TriviaCategory this pack is locked to, used to pull this pack's own stats. */
  category: string;
  /** URL base for this pack, e.g. "/trivia/harry-potter" — play/daily hrefs are derived from it. */
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  badges: string[];
  accentGlow: { top: string; bottom: string };
}

export default function PackHub({ palette, category, slug, icon, title, tagline, badges, accentGlow }: PackHubProps) {
  const [stats, setStats] = useState<PackStats>({ answered: 0, correct: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/trivia-progress");
        if (res.ok) {
          const data = await res.json();
          const row = (data.categoryStats || []).find((s: { category: string }) => s.category === category);
          if (row) setStats({ answered: row.answered, correct: row.correct });
        }
      } catch (e) {
        console.error(`Failed to load ${category} stats:`, e);
      }
      setMounted(true);
    };
    load();
  }, [category]);

  const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  return (
    <div className={`min-h-screen ${palette.pageBg} ${palette.font || ""}`}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className={`absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl ${accentGlow.top}`} />
        <div className={`absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl ${accentGlow.bottom}`} />
      </div>

      <div className="relative max-w-2xl mx-auto px-6 pt-8 pb-16">
        <Link href="/trivia/wizarding-world" className={`inline-block text-xs ${palette.mutedText} hover:opacity-80 transition-opacity`}>
          ← Wizarding World
        </Link>

        <div className="text-center mt-6 mb-8">
          <div className="text-4xl mb-3">{icon}</div>
          <h1 className={`text-4xl font-semibold tracking-wide ${palette.heading}`}>{title}</h1>
          <p className={`text-sm mt-2 ${palette.mutedText}`}>{tagline}</p>

          <div className="flex items-center justify-center gap-3 my-6">
            <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-lg">{icon}</span>
            <span className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-white/20" />
          </div>

          <div className={`flex flex-wrap justify-center gap-2 text-xs ${palette.mutedText}`}>
            {badges.map((badge) => (
              <span key={badge} className={`px-3 py-1 rounded-full ${palette.cardBg} ${palette.cardBorder}`}>
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Always rendered (skeleton before mount) so the public share pages never
            flash an empty void while progress loads. */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className={`rounded-2xl p-4 text-center ${palette.cardBg} ${palette.cardBorder}`}>
            <p className={`text-2xl font-bold ${palette.heading}`}>{mounted ? stats.answered : "—"}</p>
            <p className={`text-xs mt-1 ${palette.mutedText}`}>Questions Answered</p>
          </div>
          <div className={`rounded-2xl p-4 text-center ${palette.cardBg} ${palette.cardBorder}`}>
            <p className={`text-2xl font-bold ${palette.heading}`}>{mounted ? `${accuracy}%` : "—"}</p>
            <p className={`text-xs mt-1 ${palette.mutedText}`}>Accuracy</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link
            href={`${slug}/play`}
            className={`rounded-2xl p-5 text-center font-bold transition-all hover:-translate-y-0.5 ${palette.primaryBtn}`}
          >
            {icon} Play Quiz
          </Link>
          <Link
            href={`${slug}/daily`}
            className={`rounded-2xl p-5 text-center font-bold transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}
          >
            ⚡ Daily 5
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <Link
            href="/trivia/review"
            className={`rounded-xl p-3 text-center text-sm transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}
          >
            Review Deck
          </Link>
          <Link
            href="/trivia/stats"
            className={`rounded-xl p-3 text-center text-sm transition-all hover:-translate-y-0.5 ${palette.secondaryBtn}`}
          >
            Full Stats
          </Link>
        </div>

        <p className={`text-center text-xs ${palette.mutedText}`}>
          Review Deck and Full Stats are shared across every trivia pack.
        </p>
      </div>
    </div>
  );
}
