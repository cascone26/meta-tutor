"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_TRIVIA_CATEGORIES, TRIVIA_CATEGORIES } from "@/lib/trivia-categories";
import { TriviaUserProgress, TriviaCategory } from "@/lib/trivia-types";
import { GENERAL_EXCLUDED_CATEGORIES } from "@/lib/trivia-questions";
import { generalPalette as p } from "@/components/trivia/palettes";

const GENERAL_CATEGORIES = ALL_TRIVIA_CATEGORIES.filter(
  (c) => !GENERAL_EXCLUDED_CATEGORIES.includes(c)
);

export default function GeneralTriviaPage() {
  const [progress, setProgress] = useState<TriviaUserProgress | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const res = await fetch("/api/trivia-progress");
        if (res.ok) {
          const data = await res.json();
          const categoryStats: Record<TriviaCategory, { answered: number; correct: number }> = {} as Record<
            TriviaCategory,
            { answered: number; correct: number }
          >;
          ALL_TRIVIA_CATEGORIES.forEach((cat) => {
            categoryStats[cat] = { answered: 0, correct: 0 };
          });

          setProgress({
            totalAnswered: data.progress.total_answered || 0,
            totalCorrect: data.progress.total_correct || 0,
            streak: data.progress.streak || 0,
            longestStreak: data.progress.longest_streak || 0,
            lastPlayedDate: data.progress.last_played_date,
            level: data.progress.level || 1,
            xp: data.progress.xp || 0,
            categoryStats,
            dailyStats: {},
          });
        }
      } catch (e) {
        console.error("Failed to load trivia progress:", e);
      }
      setMounted(true);
    };

    loadProgress();
  }, []);

  if (!mounted) return null;

  const accuracy =
    progress && progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;

  return (
    <div className={`min-h-screen ${p.pageBg}`}>
      <div className="max-w-2xl mx-auto px-6 pt-8 pb-16">
        <Link href="/trivia" className={`inline-block text-xs ${p.mutedText} hover:opacity-80 transition-opacity mb-6`}>
          ← Trivia
        </Link>

        <div className="mb-8">
          <h1 className={`text-3xl font-semibold ${p.heading}`}>General Trivia</h1>
          <p className={`text-sm mt-1 ${p.mutedText}`}>
            {GENERAL_CATEGORIES.length} categories, spaced-repetition learning, daily 5 challenge
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className={`rounded-2xl p-4 text-center ${p.cardBg} ${p.cardBorder}`}>
            <p className={`text-2xl font-bold ${p.heading}`}>{progress?.totalAnswered || 0}</p>
            <p className={`text-xs mt-1 ${p.mutedText}`}>Questions Answered</p>
          </div>
          <div className={`rounded-2xl p-4 text-center ${p.cardBg} ${p.cardBorder}`}>
            <p className={`text-2xl font-bold ${p.heading}`}>{accuracy}%</p>
            <p className={`text-xs mt-1 ${p.mutedText}`}>Accuracy</p>
          </div>
          <div className={`rounded-2xl p-4 text-center ${p.cardBg} ${p.cardBorder}`}>
            <p className={`text-2xl font-bold ${p.heading}`}>{progress?.streak || 0}</p>
            <p className={`text-xs mt-1 ${p.mutedText}`}>Current Streak</p>
          </div>
          <div className={`rounded-2xl p-4 text-center ${p.cardBg} ${p.cardBorder}`}>
            <p className={`text-2xl font-bold ${p.heading}`}>{progress?.level || 1}</p>
            <p className={`text-xs mt-1 ${p.mutedText}`}>Level</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <Link href="/trivia/play" className={`rounded-2xl p-4 text-center font-semibold transition-all hover:-translate-y-0.5 ${p.primaryBtn}`}>
            Play Quiz
          </Link>
          <Link href="/trivia/review" className={`rounded-2xl p-4 text-center font-semibold transition-all hover:-translate-y-0.5 ${p.secondaryBtn}`}>
            Review Deck
          </Link>
          <Link href="/trivia/daily" className={`rounded-2xl p-4 text-center font-semibold transition-all hover:-translate-y-0.5 ${p.secondaryBtn}`}>
            Daily 5
          </Link>
          <Link href="/trivia/stats" className={`rounded-2xl p-4 text-center font-semibold transition-all hover:-translate-y-0.5 ${p.secondaryBtn}`}>
            Stats
          </Link>
        </div>

        {/* Categories */}
        <div>
          <h2 className={`text-xs font-semibold mb-3 uppercase tracking-widest ${p.mutedText}`}>Categories</h2>
          <div className="grid grid-cols-2 gap-2">
            {GENERAL_CATEGORIES.map((cat) => {
              const catInfo = TRIVIA_CATEGORIES[cat];
              return (
                <Link
                  key={cat}
                  href={`/trivia/play?category=${cat}`}
                  className={`rounded-xl p-3 text-center text-sm font-medium transition-all hover:-translate-y-0.5 ${p.cardBg}`}
                  style={{ color: catInfo.color, border: `1px solid ${catInfo.color}33` }}
                >
                  {catInfo.icon} {catInfo.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
