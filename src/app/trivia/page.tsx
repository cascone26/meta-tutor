"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface PackStats {
  answered: number;
  correct: number;
}

const PACKS = [
  {
    id: "general",
    name: "General Trivia",
    tagline: "12 categories — geography, history, science, mythology, and more",
    href: "/trivia/general",
    icon: "🧠",
    accent: "#ec4899",
    accentDark: "#f472b6",
    categories: null as string[] | null, // combined across every non-themed category
  },
  {
    id: "harry-potter",
    name: "Harry Potter",
    tagline: "The whole Wizarding World in one place — books, films, Fantastic Beasts, Cursed Child, Behind the Scenes, and J.K. Rowling. 300+ questions across 5 packs.",
    href: "/trivia/wizarding-world",
    icon: "🪄",
    accent: "#d4af37",
    accentDark: "#e8c97a",
    categories: ["harry-potter", "fantastic-beasts", "cursed-child", "hp-behind-scenes", "jk-rowling"],
  },
];

// The 5 Wizarding World sub-packs, all nested under the single Harry Potter pillar above
// (its own hub-of-hubs lives at /trivia/wizarding-world) — used to drive the combined
// "answered" readout without listing each sub-pack as its own top-level pillar here.
const THEMED_PACK_IDS = PACKS.find((p) => p.id === "harry-potter")!.categories!;

export default function TriviaUmbrellaPage() {
  const [stats, setStats] = useState<{ total: PackStats; byCategory: Record<string, PackStats> }>({
    total: { answered: 0, correct: 0 },
    byCategory: {},
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/trivia-progress");
        if (res.ok) {
          const data = await res.json();
          const byCategory: Record<string, PackStats> = {};
          THEMED_PACK_IDS.forEach((cat) => {
            const row = (data.categoryStats || []).find((s: { category: string }) => s.category === cat);
            byCategory[cat] = row ? { answered: row.answered, correct: row.correct } : { answered: 0, correct: 0 };
          });
          setStats({
            total: {
              answered: data.progress?.total_answered || 0,
              correct: data.progress?.total_correct || 0,
            },
            byCategory,
          });
        }
      } catch (e) {
        console.error("Failed to load trivia progress:", e);
      }
      setMounted(true);
    };
    load();
  }, []);

  const themedAnswered = THEMED_PACK_IDS.reduce((sum, cat) => sum + (stats.byCategory[cat]?.answered || 0), 0);
  const generalAnswered = Math.max(stats.total.answered - themedAnswered, 0);

  return (
    <div
      className="min-h-screen text-fuchsia-50"
      style={{
        background:
          "radial-gradient(ellipse 110% 70% at 50% -10%, rgba(236,72,153,0.14), transparent 60%), linear-gradient(180deg, #120a1c 0%, #0b0712 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-16">
        <Link href="/" className="inline-block text-xs text-fuchsia-200/50 hover:text-fuchsia-200/80 transition-colors mb-6">
          ← Hub
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-fuchsia-300">Trivia</h1>
          <p className="text-sm mt-1 text-fuchsia-200/60">
            Two packs, one progress tracker — spaced-repetition review and daily challenges across both.
          </p>
          <Link
            href="/trivia/wizarding-world"
            className="inline-block text-xs mt-2 text-amber-300/80 hover:text-amber-200 transition-colors"
          >
            🔗 The Harry Potter pillar below is also the public link you can send people — no login needed →
          </Link>
        </div>

        {mounted && (
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="rounded-2xl p-4 text-center bg-white/[0.04] backdrop-blur-xl border border-fuchsia-500/20">
              <p className="text-2xl font-bold text-fuchsia-300">{stats.total.answered}</p>
              <p className="text-xs mt-1 text-fuchsia-200/60">Answered</p>
            </div>
            <div className="rounded-2xl p-4 text-center bg-white/[0.04] backdrop-blur-xl border border-fuchsia-500/20">
              <p className="text-2xl font-bold text-fuchsia-300">
                {stats.total.answered > 0 ? Math.round((stats.total.correct / stats.total.answered) * 100) : 0}%
              </p>
              <p className="text-xs mt-1 text-fuchsia-200/60">Accuracy</p>
            </div>
            <div className="rounded-2xl p-4 text-center bg-white/[0.04] backdrop-blur-xl border border-fuchsia-500/20">
              <p className="text-2xl font-bold text-fuchsia-300">{themedAnswered}</p>
              <p className="text-xs mt-1 text-fuchsia-200/60">⚡ Wizarding World</p>
            </div>
          </div>
        )}

        <div className="grid gap-4 mb-8">
          {PACKS.map((pack, i) => (
            <Link
              key={pack.id}
              href={pack.href}
              className="group relative flex items-center justify-between rounded-2xl px-6 py-6 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: `linear-gradient(135deg, ${pack.accent}22 0%, rgba(255,255,255,0.03) 100%)`,
                border: `1px solid ${pack.accent}55`,
                backdropFilter: "blur(16px)",
                animation: "fadeUpIn 0.6s cubic-bezier(0.16,1,0.3,1) both",
                animationDelay: `${140 + i * 100}ms`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 16px 48px -12px ${pack.accent}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl shrink-0">{pack.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg">{pack.name}</span>
                  </div>
                  <p className="text-xs mt-1 max-w-sm" style={{ color: `${pack.accentDark}cc` }}>
                    {pack.tagline}
                  </p>
                  {mounted && (
                    <p className="text-[11px] mt-2 opacity-60">
                      {pack.categories
                        ? `${pack.categories.reduce((sum, cat) => sum + (stats.byCategory[cat]?.answered || 0), 0)} answered`
                        : `${generalAnswered} answered`}
                    </p>
                  )}
                </div>
              </div>
              <span
                className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                style={{ color: pack.accentDark }}
              >
                →
              </span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/trivia/review"
            className="rounded-xl p-3 text-center text-sm font-medium transition-all hover:-translate-y-0.5 bg-white/[0.04] border border-fuchsia-400/20 hover:bg-white/[0.07]"
          >
            Review Deck
          </Link>
          <Link
            href="/trivia/stats"
            className="rounded-xl p-3 text-center text-sm font-medium transition-all hover:-translate-y-0.5 bg-white/[0.04] border border-fuchsia-400/20 hover:bg-white/[0.07]"
          >
            Full Stats
          </Link>
        </div>
      </div>
    </div>
  );
}
