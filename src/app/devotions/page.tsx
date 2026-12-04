"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PrayingHandsIcon, CalendarIcon } from "@/components/devotions/DevotionsIcons";
import { getTodaySuggestions, TodaySuggestions } from "@/lib/devotions/novena-logic";

const TILES = [
  { href: "/devotions/novenas", title: "Novenas", desc: "9, 33, and 54-day prayer plans — day-by-day prayers, progress tracking, favorites.", icon: PrayingHandsIcon },
  { href: "/devotions/calendar", title: "Feast Days & Patron Saints", desc: "A curated calendar, searchable by intention — \"lost causes,\" \"travelers,\" \"healing.\"", icon: CalendarIcon },
];

export default function DevotionsHome() {
  const [suggestions, setSuggestions] = useState<TodaySuggestions | null>(null);

  useEffect(() => {
    setSuggestions(getTodaySuggestions());
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: "var(--d-text)" }}>Devotions</h1>
        <p className="text-sm mt-1" style={{ color: "var(--d-muted)" }}>
          A personal novena and prayer companion — reminders, feast days, patron saints, and
          what's worth praying today.
        </p>
      </div>

      {suggestions && (
        <Link
          href="/devotions/novenas"
          className="d-card block p-4 transition-transform hover:-translate-y-0.5"
          style={{ borderColor: "var(--d-accent)" }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--d-accent)" }}>
            🙏 Today
          </p>
          {suggestions.feastsToday.length > 0 && (
            <p className="text-sm font-medium" style={{ color: "var(--d-text)" }}>{suggestions.feastsToday[0].name}</p>
          )}
          {suggestions.activeFeastCountdowns.length > 0 ? (
            <p className="text-sm mt-0.5" style={{ color: "var(--d-muted)" }}>
              {suggestions.activeFeastCountdowns[0].novena.title} — Day {suggestions.activeFeastCountdowns[0].dayNumber} of{" "}
              {suggestions.activeFeastCountdowns[0].novena.lengthDays}
            </p>
          ) : suggestions.userActiveNovenas.length > 0 ? (
            <p className="text-sm mt-0.5" style={{ color: "var(--d-muted)" }}>
              {suggestions.userActiveNovenas[0].novena.title} — Day {suggestions.userActiveNovenas[0].dayNumber} of{" "}
              {suggestions.userActiveNovenas[0].novena.lengthDays}
            </p>
          ) : suggestions.feastsToday.length === 0 ? (
            <p className="text-sm mt-0.5" style={{ color: "var(--d-muted)" }}>
              Nothing urgent today — {suggestions.evergreenPick.title} is always worth praying.
            </p>
          ) : null}
        </Link>
      )}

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
    </div>
  );
}
