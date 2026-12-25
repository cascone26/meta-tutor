"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PrayingHandsIcon, CalendarIcon, ScrollIcon, BeadsIcon, OpenBookIcon } from "@/components/devotions/DevotionsIcons";
import { getTodaySuggestions, TodaySuggestions } from "@/lib/devotions/novena-logic";
import { getHistory } from "@/lib/devotions/novena-history";
import { getCurrentStreak, hasAnyHistory, getFreezeStatus } from "@/lib/devotions/streak";
import { SectionLabel, StatTile, ProgressBar } from "@/components/devotions/DevotionsUI";

const TILES = [
  { href: "/devotions/novenas", title: "Novenas", desc: "9, 33, and 54-day prayer plans — day-by-day prayers, intentions, favorites.", icon: PrayingHandsIcon },
  { href: "/devotions/chaplets", title: "Chaplets & Litanies", desc: "No deadline, no intention required — the Divine Mercy Chaplet, classic litanies, the Angelus, and more.", icon: BeadsIcon },
  { href: "/devotions/lectio", title: "Daily Contemplation", desc: "A rotating Gospel scene, guided through Lectio Divina's four steps: read, reflect, respond, rest.", icon: OpenBookIcon },
  { href: "/devotions/calendar", title: "Feast Days & Patron Saints", desc: "A curated calendar, searchable by intention — \"lost causes,\" \"travelers,\" \"healing.\"", icon: CalendarIcon },
  { href: "/devotions/history", title: "Prayer History", desc: "Every novena you've prayed, what you asked for, and how it was answered.", icon: ScrollIcon },
];

export default function DevotionsHome() {
  const [suggestions, setSuggestions] = useState<TodaySuggestions | null>(null);
  const [stats, setStats] = useState({ completed: 0, answered: 0 });
  const [streak, setStreak] = useState(0);
  const [returningUser, setReturningUser] = useState(false);
  const [freezeAvailable, setFreezeAvailable] = useState(false);

  useEffect(() => {
    setSuggestions(getTodaySuggestions());
    const history = getHistory();
    setStats({
      completed: history.filter((h) => h.outcome === "completed").length,
      answered: history.filter((h) => h.answer).length,
    });
    const currentStreak = getCurrentStreak();
    setStreak(currentStreak);
    setReturningUser(currentStreak === 0 && hasAnyHistory());
    setFreezeAvailable(getFreezeStatus().available);
  }, []);

  const heroFeast = suggestions?.feastsToday[0];
  const heroCountdown = suggestions?.activeFeastCountdowns[0];
  const heroActive = suggestions?.userActiveNovenas[0];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-7">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: "var(--d-text)" }}>Devotions</h1>
        <p className="text-sm mt-1" style={{ color: "var(--d-muted)" }}>
          A personal novena and prayer companion — feast days, patron saints, and what's worth
          praying today.
        </p>
      </div>

      {suggestions && (
        <section>
          <SectionLabel tone="accent">🙏 Today</SectionLabel>
          <Link
            href="/devotions/novenas"
            className="d-card block p-4 transition-transform hover:-translate-y-0.5"
            style={{ borderColor: "var(--d-accent)" }}
          >
            {heroFeast && (
              <p className="text-base font-semibold" style={{ color: "var(--d-text)" }}>{heroFeast.name}</p>
            )}
            {heroCountdown ? (
              <div className={heroFeast ? "mt-2" : ""}>
                <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>{heroCountdown.novena.title}</p>
                <p className="mt-1 text-xs" style={{ color: "var(--d-muted)" }}>
                  Day {heroCountdown.dayNumber} of {heroCountdown.novena.lengthDays} — leads to {heroCountdown.novena.feastName}
                </p>
                <div className="mt-2">
                  <ProgressBar value={heroCountdown.dayNumber} max={heroCountdown.novena.lengthDays} />
                </div>
              </div>
            ) : heroActive ? (
              <div className={heroFeast ? "mt-2" : ""}>
                <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>{heroActive.novena.title}</p>
                <p className="mt-1 text-xs" style={{ color: "var(--d-muted)" }}>
                  Day {heroActive.dayNumber} of {heroActive.novena.lengthDays}
                </p>
                <div className="mt-2">
                  <ProgressBar value={heroActive.dayNumber} max={heroActive.novena.lengthDays} />
                </div>
              </div>
            ) : !heroFeast ? (
              <p className="text-sm" style={{ color: "var(--d-muted)" }}>
                Nothing urgent today — <span style={{ color: "var(--d-text)" }}>{suggestions.evergreenPick.title}</span> is
                always worth praying.
              </p>
            ) : null}
          </Link>
        </section>
      )}

      {suggestions && suggestions.userActiveNovenas.length > 0 && (
        <section>
          <SectionLabel>Continue Praying</SectionLabel>
          <div className="space-y-2">
            {suggestions.userActiveNovenas.map(({ novena, dayNumber }) => (
              <Link key={novena.id} href={`/devotions/novenas/${novena.id}`} className="d-card block p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>{novena.title}</p>
                  <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-accent-wash)", color: "var(--d-accent)" }}>
                    Day {dayNumber}/{novena.lengthDays}
                  </span>
                </div>
                <div className="mt-2">
                  <ProgressBar value={dayNumber} max={novena.lengthDays} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionLabel>Your Prayer Life</SectionLabel>
        <div className="flex gap-3">
          <StatTile value={streak > 0 ? `🔥 ${streak}` : 0} label="Day streak" />
          <StatTile value={stats.completed} label="Novenas completed" />
          <StatTile value={stats.answered} label="Answered prayers" />
        </div>
        {freezeAvailable && streak > 0 && (
          <p className="mt-2 text-xs" style={{ color: "var(--d-accent)" }}>
            🧊 A streak freeze is ready — one missed day won&apos;t break your streak.
          </p>
        )}
        <Link
          href="/devotions/calendar"
          className="mt-2 block text-xs"
          style={{ color: "var(--d-muted)" }}
        >
          {streak > 0
            ? "Keep it going — see what's on the calendar next →"
            : returningUser
              ? "Welcome back — your prayers still count. See what's on the calendar →"
              : "Mark a day complete to start your streak — see what's on the calendar →"}
        </Link>
      </section>

      <section>
        <SectionLabel>Explore</SectionLabel>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className="d-card p-4 flex flex-col gap-2 transition-transform hover:-translate-y-0.5"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "var(--d-accent-wash)", color: "var(--d-accent)" }}
                >
                  <Icon size={18} />
                </div>
                <p className="text-sm font-semibold" style={{ color: "var(--d-text)" }}>{tile.title}</p>
                <p className="text-xs" style={{ color: "var(--d-muted)" }}>{tile.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
