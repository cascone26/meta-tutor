"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDailyStatus } from "@/lib/trivia-daily-status";
import { TRIVIA_CATEGORIES } from "@/lib/trivia-categories";
import { rankForAnswered, nextRankThreshold } from "@/lib/trivia-ranks";
import { FUN_FACTS } from "@/lib/trivia-fun-facts";
import type { TriviaCategory } from "@/lib/trivia-types";

interface PackStats {
  answered: number;
  correct: number;
}

// One storageKey per pack's Daily 5 (see each pack's daily/page.tsx) — the
// Wizarding World pillar fans out to 5 sub-pack challenges, so its "done
// today" status is a count across all five, not a single key.
const GENERAL_DAILY_KEY = "mt_trivia_daily";
const WIZARDING_DAILY_KEYS = ["mt_trivia_daily_hp", "mt_trivia_daily_fb", "mt_trivia_daily_cc", "mt_trivia_daily_bts", "mt_trivia_daily_jkr"];

// The 12 non-themed general categories, for the "Explore by category" chip grid.
const HP_CATEGORY_SET = new Set<TriviaCategory>(["harry-potter", "fantastic-beasts", "cursed-child", "hp-behind-scenes", "jk-rowling"]);
const GENERAL_CATEGORIES = (Object.keys(TRIVIA_CATEGORIES) as TriviaCategory[]).filter((c) => !HP_CATEGORY_SET.has(c));
const THEMED_PACK_IDS: TriviaCategory[] = ["harry-potter", "fantastic-beasts", "cursed-child", "hp-behind-scenes", "jk-rowling"];

const PACKS = [
  {
    id: "general",
    name: "General Trivia",
    tagline: "12 categories — geography, history, science, mythology, and more",
    href: "/trivia/general",
    icon: "🧠",
    accent: "#ec4899",
    glow: "rgba(236,72,153,0.55)",
  },
  {
    id: "harry-potter",
    name: "Harry Potter",
    tagline: "The whole Wizarding World — books, films, Fantastic Beasts, Cursed Child, and more. 300+ questions across 5 packs.",
    href: "/trivia/wizarding-world",
    icon: "🪄",
    accent: "#e8c86a",
    glow: "rgba(212,175,55,0.45)",
  },
];

// Hours until local midnight — drives the "resets in" pill (NYT Games scarcity cue).
function hoursUntilMidnight(): number {
  const now = new Date();
  const mid = new Date(now);
  mid.setHours(24, 0, 0, 0);
  return Math.max(1, Math.ceil((mid.getTime() - now.getTime()) / 3600000));
}

// Five-dot completion grid (NYT share-grid aesthetic): `done` filled, rest hollow.
function DotRow({ done, total, color }: { done: number; total: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full transition-colors"
          style={{ background: i < done ? color : "transparent", border: `1px solid ${i < done ? color : "rgba(255,255,255,0.22)"}` }}
        />
      ))}
    </div>
  );
}

export default function TriviaUmbrellaPage() {
  const [stats, setStats] = useState<{ total: PackStats; byCategory: Record<string, PackStats>; streak: number; longest: number }>({
    total: { answered: 0, correct: 0 },
    byCategory: {},
    streak: 0,
    longest: 0,
  });
  const [mounted, setMounted] = useState(false);
  const [dailyStatus, setDailyStatus] = useState({ generalDone: false, wizardingDoneCount: 0 });
  const [factIdx, setFactIdx] = useState(0);
  // Computed after mount only — hoursUntilMidnight() reads the clock, so calling it
  // during render would mismatch server vs client hydration near an hour boundary.
  const [resetsIn, setResetsIn] = useState<number | null>(null);

  useEffect(() => {
    setDailyStatus({
      generalDone: getDailyStatus(GENERAL_DAILY_KEY).completed,
      wizardingDoneCount: WIZARDING_DAILY_KEYS.filter((k) => getDailyStatus(k).completed).length,
    });
    setResetsIn(hoursUntilMidnight());
    // Rotate the teaser fact by day so it's stable within a session but fresh daily.
    const dayNum = Math.floor(Date.now() / 86400000);
    setFactIdx(dayNum % FUN_FACTS.length);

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
            total: { answered: data.progress?.total_answered || 0, correct: data.progress?.total_correct || 0 },
            byCategory,
            streak: data.progress?.streak || 0,
            longest: data.progress?.longest_streak || 0,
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
  const accuracy = stats.total.answered > 0 ? Math.round((stats.total.correct / stats.total.answered) * 100) : 0;
  const rank = rankForAnswered(stats.total.answered);
  const nextAt = nextRankThreshold(stats.total.answered);
  const fact = FUN_FACTS[factIdx];

  return (
    <div
      className="min-h-screen text-fuchsia-50"
      style={{
        background:
          "radial-gradient(ellipse 120% 70% at 50% -8%, rgba(236,72,153,0.20), transparent 58%), radial-gradient(ellipse 80% 50% at 90% 108%, rgba(168,85,247,0.16), transparent 60%), linear-gradient(180deg, #140a1f 0%, #0b0712 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 pt-8 pb-16">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-7">
          <Link href="/" className="text-xs text-fuchsia-200/50 hover:text-fuchsia-200/90 transition-colors">
            ← Hub
          </Link>
          {resetsIn !== null && (
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full text-fuchsia-100/70 bg-white/[0.05] border border-fuchsia-400/15">
              ↻ Dailies reset in {resetsIn}h
            </span>
          )}
        </div>

        {/* Hero */}
        <div className="mb-7">
          <h1
            className="text-4xl font-bold tracking-tight"
            style={{
              backgroundImage: "linear-gradient(100deg, #f9a8d4 0%, #ec4899 45%, #c084fc 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              animation: "shimmerText 6s linear infinite",
            }}
          >
            Trivia
          </h1>
          <p className="text-sm mt-1.5 text-fuchsia-200/65">
            Two packs, one tracker — spaced-repetition review and daily challenges across both.
          </p>
        </div>

        {/* Streak + stats band — always rendered; skeleton values before mount so it never looks empty */}
        <div
          className="grid grid-cols-3 rounded-2xl mb-6 overflow-hidden"
          style={{ background: "rgba(255,255,255,0.045)", backdropFilter: "blur(16px)", border: "1px solid rgba(236,72,153,0.22)" }}
        >
          <div className="px-4 py-4 text-center border-r border-white/[0.07]">
            <p className="text-2xl font-bold text-orange-300 tabular-nums">
              {mounted ? stats.streak : "—"}
              <span className="text-base"> 🔥</span>
            </p>
            <p className="text-[11px] mt-0.5 text-fuchsia-200/55">
              Day streak{mounted && stats.longest > 0 ? ` · best ${stats.longest}` : ""}
            </p>
          </div>
          <div className="px-4 py-4 text-center border-r border-white/[0.07]">
            <p className="text-2xl font-bold text-fuchsia-300 tabular-nums">{mounted ? stats.total.answered : "—"}</p>
            <p className="text-[11px] mt-0.5 text-fuchsia-200/55">
              Answered
              {mounted && rank ? (
                <>
                  {" · "}
                  <span style={{ color: rank.color }}>{rank.title}</span>
                </>
              ) : null}
            </p>
          </div>
          <div className="px-4 py-4 text-center">
            <p className="text-2xl font-bold text-fuchsia-300 tabular-nums">{mounted ? accuracy : "—"}%</p>
            <p className="text-[11px] mt-0.5 text-fuchsia-200/55">Accuracy</p>
          </div>
        </div>
        {mounted && rank && nextAt ? (
          <p className="-mt-4 mb-6 text-center text-[11px] text-fuchsia-200/45">
            {nextAt - stats.total.answered} more to reach the next rank
          </p>
        ) : null}

        {/* Today's Challenges */}
        <h2 className="text-[11px] font-semibold mb-2.5 uppercase tracking-[0.18em] text-fuchsia-200/45">🎯 Today&apos;s Challenge</h2>
        <div className="grid grid-cols-2 gap-3 mb-7">
          <Link
            href="/trivia/daily"
            className="group rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "rgba(255,255,255,0.045)", backdropFilter: "blur(16px)", border: "1px solid rgba(236,72,153,0.22)" }}
          >
            <p className="text-sm font-semibold text-fuchsia-100">General Daily 5</p>
            <p className="text-xs mt-1 mb-2.5 text-fuchsia-200/60">
              {mounted ? (dailyStatus.generalDone ? "✓ Done for today" : "Not played yet →") : "Daily 5 →"}
            </p>
            <DotRow done={mounted && dailyStatus.generalDone ? 5 : 0} total={5} color="#ec4899" />
          </Link>
          <Link
            href="/trivia/wizarding-world"
            className="group rounded-2xl p-4 transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "rgba(255,255,255,0.045)", backdropFilter: "blur(16px)", border: "1px solid rgba(212,175,55,0.28)" }}
          >
            <p className="text-sm font-semibold text-amber-100">Wizarding World</p>
            <p className="text-xs mt-1 mb-2.5 text-amber-200/65">
              {mounted ? `${dailyStatus.wizardingDoneCount}/5 packs done` : "5 Daily 5s →"}
            </p>
            <DotRow done={mounted ? dailyStatus.wizardingDoneCount : 0} total={5} color="#e8c86a" />
          </Link>
        </div>

        {/* Packs */}
        <div className="grid gap-3.5 mb-7">
          {PACKS.map((pack, i) => (
            <Link
              key={pack.id}
              href={pack.href}
              className="group relative flex items-center justify-between rounded-2xl px-6 py-5 transition-all duration-200 hover:-translate-y-1"
              style={{
                background: `linear-gradient(135deg, ${pack.accent}26 0%, rgba(255,255,255,0.03) 70%)`,
                border: `1px solid ${pack.accent}66`,
                backdropFilter: "blur(16px)",
                animation: "fadeUpIn 0.55s cubic-bezier(0.16,1,0.3,1) both",
                animationDelay: `${120 + i * 90}ms`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 18px 50px -14px ${pack.glow}`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                  style={{ background: `${pack.accent}22`, border: `1px solid ${pack.accent}44` }}
                >
                  {pack.icon}
                </span>
                <div className="min-w-0">
                  <span className="font-semibold text-lg" style={{ color: pack.accent }}>
                    {pack.name}
                  </span>
                  <p className="text-xs mt-0.5 text-white/55 line-clamp-2">{pack.tagline}</p>
                  {mounted && (
                    <p className="text-[11px] mt-1.5 text-white/40">
                      {pack.id === "general" ? `${generalAnswered} answered` : `${themedAnswered} answered`}
                    </p>
                  )}
                </div>
              </div>
              <span className="text-lg transition-transform duration-200 group-hover:translate-x-1" style={{ color: pack.accent }}>
                →
              </span>
            </Link>
          ))}
        </div>

        {/* Live Fun Fact teaser */}
        <Link
          href="/trivia/facts"
          className="group block rounded-2xl px-5 py-4 mb-7 transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(135deg, rgba(236,72,153,0.16) 0%, rgba(168,85,247,0.12) 100%)",
            border: "1px solid rgba(236,72,153,0.32)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200/60">💡 Did you know?</span>
            <span className="text-sm text-fuchsia-300 transition-transform duration-200 group-hover:translate-x-1">More →</span>
          </div>
          <p className="text-sm leading-relaxed text-fuchsia-50/90">
            {mounted ? fact.fact : "A new surprising, verified fact every day — no quiz, just learn."}
          </p>
        </Link>

        {/* Explore by category */}
        <h2 className="text-[11px] font-semibold mb-2.5 uppercase tracking-[0.18em] text-fuchsia-200/45">Explore by category</h2>
        <div className="flex flex-wrap gap-2 mb-7">
          {GENERAL_CATEGORIES.map((cat) => {
            const c = TRIVIA_CATEGORIES[cat];
            return (
              <Link
                key={cat}
                href={`/trivia/play?category=${cat}`}
                className="flex items-center gap-1.5 rounded-full pl-2 pr-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: `${c.color}1f`, border: `1px solid ${c.color}55`, color: "#f5e9f2" }}
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/trivia/review"
            className="rounded-xl p-3 text-center text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 bg-white/[0.05] border border-fuchsia-400/20 hover:bg-white/[0.08]"
          >
            Review Deck
          </Link>
          <Link
            href="/trivia/stats"
            className="rounded-xl p-3 text-center text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 bg-white/[0.05] border border-fuchsia-400/20 hover:bg-white/[0.08]"
          >
            Full Stats
          </Link>
        </div>

        <Link
          href="/trivia/wizarding-world"
          className="block text-center text-[11px] mt-5 text-amber-300/70 hover:text-amber-200 transition-colors"
        >
          🔗 The Harry Potter pack is a public link you can share — no login needed →
        </Link>
      </div>
    </div>
  );
}
