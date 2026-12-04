"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/veritas/PageHeader";
import SectionStar from "@/components/veritas/SectionStar";
import { FEAST_CALENDAR, FeastEntry, getFeastsForMonth, searchFeastsByPatronage } from "@/data/veritas/feast-calendar";
import { getStars } from "@/lib/veritas/stars";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function feastSectionId(f: FeastEntry): string {
  return `${f.date}|${f.name}`;
}

const RANK_COLOR: Record<string, string> = {
  solemnity: "text-amber-500",
  feast: "text-stone-200",
  memorial: "text-stone-400",
  "optional memorial": "text-stone-500",
  devotion: "text-stone-400",
};

export default function CalendarPage() {
  const [mode, setMode] = useState<"today" | "month" | "search" | "favorites">("today");
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [query, setQuery] = useState("");
  const [todayList, setTodayList] = useState<FeastEntry[]>([]);
  const [favKeys, setFavKeys] = useState<string[]>([]);

  const refresh = () => {
    const now = new Date();
    const key = `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    setTodayList(FEAST_CALENDAR.filter((f) => f.date === key));
    setFavKeys(
      getStars()
        .filter((s) => s.page === "feast-calendar")
        .map((s) => s.key.replace("feast-calendar:", ""))
    );
  };

  useEffect(() => {
    refresh();
  }, []);

  const monthList = getFeastsForMonth(String(month).padStart(2, "0"));
  const searchResults = query.trim() ? searchFeastsByPatronage(query.trim()) : [];
  const favorites = FEAST_CALENDAR.filter((f) => favKeys.includes(feastSectionId(f)));

  const Card = ({ f }: { f: FeastEntry }) => (
    <div className="rounded-xl border border-stone-800 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-stone-600">
            {f.date} {f.years ? `· ${f.years}` : ""}
          </p>
          <p className={`font-medium ${RANK_COLOR[f.rank] || "text-stone-200"}`}>{f.name}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-stone-600">{f.rank}</p>
          <p className="mt-2 text-sm text-stone-400">{f.blurb}</p>
          {f.patronOf.length > 0 && (
            <p className="mt-2 text-xs text-stone-500">
              <span className="text-stone-600">Patron of:</span> {f.patronOf.join(", ")}
            </p>
          )}
          {f.novenaId && (
            <Link
              href={`/veritas/novenas/${f.novenaId}`}
              className="mt-2 inline-block rounded-lg bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-500"
            >
              Novena available →
            </Link>
          )}
        </div>
        <SectionStar
          page="feast-calendar"
          href="/veritas/calendar"
          sectionId={feastSectionId(f)}
          title={f.name}
          summary={f.blurb}
          className="text-lg"
        />
      </div>
    </div>
  );

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Feast Days & Patron Saints"
        subtitle="A curated calendar — not the full 365-day Roman Calendar, but ~150 feasts worth knowing"
        icon="📅"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 flex gap-1 border-b border-stone-800 bg-stone-950 px-6 py-2">
          {[
            { id: "today", label: "Today" },
            { id: "month", label: "By Month" },
            { id: "search", label: "Find a Patron" },
            { id: "favorites", label: `Favorites (${favorites.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setMode(t.id as typeof mode)}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                mode === t.id ? "bg-amber-500/10 text-amber-500" : "text-stone-500 hover:text-stone-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="px-6 py-5 space-y-3">
          {mode === "today" && (
            <>
              {todayList.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-600">
                  No entry for today in this curated calendar yet — try "By Month" or add one.
                </p>
              )}
              {todayList.map((f) => <Card key={feastSectionId(f)} f={f} />)}
            </>
          )}

          {mode === "month" && (
            <>
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="rounded-lg border border-stone-800 bg-stone-900 px-3 py-2 text-sm text-stone-200 outline-none focus:border-amber-700"
              >
                {MONTHS.map((name, i) => (
                  <option key={name} value={i + 1}>{name}</option>
                ))}
              </select>
              {monthList.map((f) => <Card key={feastSectionId(f)} f={f} />)}
              {monthList.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-600">No entries for this month yet.</p>
              )}
            </>
          )}

          {mode === "search" && (
            <>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 'travelers', 'students', 'lost causes', 'healing'..."
                className="w-full rounded-lg border border-stone-800 bg-stone-900 px-3 py-2 text-sm text-stone-200 placeholder-stone-600 outline-none focus:border-amber-700"
              />
              {searchResults.map((f) => <Card key={feastSectionId(f)} f={f} />)}
              {query.trim() && searchResults.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-600">No patron found for "{query}" in this curated set.</p>
              )}
            </>
          )}

          {mode === "favorites" && (
            <>
              {favorites.map((f) => <Card key={feastSectionId(f)} f={f} />)}
              {favorites.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-600">
                  No favorited feasts yet — star one from any tab.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
