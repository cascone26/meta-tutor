"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDailyStatus } from "@/lib/trivia-daily-status";

const PACKS = [
  {
    id: "harry-potter",
    name: "Harry Potter",
    tagline: "120 deep-cut questions. Real canon, not “name the four houses.”",
    href: "/trivia/harry-potter",
    icon: "🪄",
    accent: "#d4af37",
    accentDark: "#e8c97a",
    dailyKey: "mt_trivia_daily_hp",
  },
  {
    id: "fantastic-beasts",
    name: "Fantastic Beasts",
    tagline: "Newt's case, the Obscurus, and the Grindelwald years.",
    href: "/trivia/fantastic-beasts",
    icon: "🧳",
    accent: "#0d9488",
    accentDark: "#2dd4bf",
    dailyKey: "mt_trivia_daily_fb",
  },
  {
    id: "cursed-child",
    name: "Cursed Child",
    tagline: "19 years later. A stolen Time-Turner and the eighth story.",
    href: "/trivia/cursed-child",
    icon: "⏳",
    accent: "#6366f1",
    accentDark: "#a5b4fc",
    dailyKey: "mt_trivia_daily_cc",
  },
  {
    id: "hp-behind-scenes",
    name: "Behind the Scenes",
    tagline: "Casting near-misses, real filming locations, budgets, box office.",
    href: "/trivia/hp-behind-scenes",
    icon: "🎬",
    accent: "#64748b",
    accentDark: "#cbd5e1",
    dailyKey: "mt_trivia_daily_bts",
  },
  {
    id: "jk-rowling",
    name: "J.K. Rowling & Beyond",
    tagline: "The writing story, Robert Galbraith, Lumos, and life after Hogwarts.",
    href: "/trivia/jk-rowling",
    icon: "🖋️",
    accent: "#15803d",
    accentDark: "#4ade80",
    dailyKey: "mt_trivia_daily_jkr",
  },
];

export default function WizardingWorldIndex() {
  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const done: Record<string, boolean> = {};
    PACKS.forEach((p) => { done[p.id] = getDailyStatus(p.dailyKey).completed; });
    setDailyDone(done);
  }, []);

  return (
    <div
      className="min-h-screen text-amber-50 font-[family-name:var(--font-hp)]"
      style={{
        background:
          "radial-gradient(ellipse 110% 70% at 50% -10%, rgba(212,175,55,0.14), transparent 60%), radial-gradient(ellipse 80% 50% at 90% 100%, rgba(99,102,241,0.12), transparent 60%), linear-gradient(180deg, #0a0812 0%, #07060c 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-16">
        <div className="text-center mb-10">
          <div className="text-4xl mb-3">⚡</div>
          <h1 className="text-4xl font-semibold tracking-wide text-amber-300">Wizarding World Trivia</h1>
          <p className="text-sm mt-3 text-amber-100/60">
            Five packs. Deep, real-canon questions across the books, the films, the stage play, the
            spin-offs, and the woman who wrote it all — free to play, no account needed.
          </p>
        </div>

        <div className="grid gap-4 mb-10">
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
                animationDelay: `${140 + i * 90}ms`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 16px 48px -12px ${pack.accent}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl shrink-0">{pack.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg">{pack.name}</span>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider rounded-full px-2 py-0.5"
                      style={{
                        background: dailyDone[pack.id] ? `${pack.accent}33` : "rgba(255,255,255,0.06)",
                        color: dailyDone[pack.id] ? pack.accentDark : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {dailyDone[pack.id] ? "✓ Daily done" : "Daily 5"}
                    </span>
                  </div>
                  <p className="text-xs mt-1 max-w-sm" style={{ color: `${pack.accentDark}cc` }}>
                    {pack.tagline}
                  </p>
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

        <p className="text-center text-xs text-amber-100/40">
          Each pack has a full quiz mode and a Daily 5 challenge. Sign in on the main site for
          progress tracking and spaced-repetition review across every pack.
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeUpIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
