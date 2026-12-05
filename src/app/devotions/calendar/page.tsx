"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FEAST_CALENDAR, FeastEntry, getFeastsForMonth, searchFeastsByPatronage } from "@/lib/devotions-content/feast-calendar";
import { getFavorites, isFavoriteFeast, toggleFavoriteFeast } from "@/lib/devotions/favorites";
import { StarFilledIcon, StarOutlineIcon } from "@/components/devotions/DevotionsIcons";
import { SectionLabel } from "@/components/devotions/DevotionsUI";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function feastKey(f: FeastEntry): string {
  return `${f.date}|${f.name}`;
}

const RANK_COLOR: Record<string, string> = {
  solemnity: "var(--d-accent)",
  feast: "var(--d-text)",
  memorial: "var(--d-muted)",
  "optional memorial": "var(--d-muted)",
  devotion: "var(--d-muted)",
};

const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: "0.4rem 0.75rem",
  borderRadius: "9999px",
  fontSize: "0.85rem",
  background: active ? "var(--d-accent-wash)" : "transparent",
  color: active ? "var(--d-accent)" : "var(--d-muted)",
});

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
    setFavKeys(getFavorites().feastKeys);
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleToggleFav = (f: FeastEntry) => {
    toggleFavoriteFeast(feastKey(f));
    refresh();
  };

  const monthList = getFeastsForMonth(String(month).padStart(2, "0"));
  const searchResults = query.trim() ? searchFeastsByPatronage(query.trim()) : [];
  const favorites = FEAST_CALENDAR.filter((f) => favKeys.includes(feastKey(f)));

  const Card = ({ f }: { f: FeastEntry }) => (
    <div className="d-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: RANK_COLOR[f.rank] || "var(--d-muted)" }} aria-hidden />
            <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>
              {f.date} {f.years ? `· ${f.years}` : ""} · {f.rank}
            </p>
          </div>
          <p className="mt-1 font-medium" style={{ color: RANK_COLOR[f.rank] || "var(--d-text)" }}>{f.name}</p>
          <p className="mt-2 text-sm" style={{ color: "var(--d-text)" }}>{f.blurb}</p>
          {f.patronOf.length > 0 && (
            <p className="mt-2 text-xs" style={{ color: "var(--d-muted)" }}>
              <span>Patron of:</span> {f.patronOf.join(", ")}
            </p>
          )}
          {f.novenaId && (
            <Link href={`/devotions/novenas/${f.novenaId}`} className="mt-2 inline-block rounded-lg px-2 py-1 text-xs font-medium" style={{ background: "var(--d-accent-wash)", color: "var(--d-accent)" }}>
              Novena available →
            </Link>
          )}
        </div>
        <button onClick={() => handleToggleFav(f)} aria-label="Toggle favorite" className="d-icon-btn shrink-0" style={{ color: "var(--d-accent)" }}>
          {favKeys.includes(feastKey(f)) ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Feast Days & Patron Saints</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>
          A curated calendar — not the full 365-day Roman Calendar, but {FEAST_CALENDAR.length}+ feasts worth knowing
        </p>
      </div>

      <div className="flex gap-1 flex-wrap">
        {[
          { id: "today", label: "Today" },
          { id: "month", label: "By Month" },
          { id: "search", label: "Find a Patron" },
          { id: "favorites", label: `Favorites (${favorites.length})` },
        ].map((t) => (
          <button key={t.id} onClick={() => setMode(t.id as typeof mode)} style={tabBtn(mode === t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {mode === "today" && (
          <>
            {todayList.length === 0 && (
              <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>
                No entry for today in this curated calendar yet — try "By Month" or add one.
              </p>
            )}
            {todayList.map((f) => <Card key={feastKey(f)} f={f} />)}
          </>
        )}

        {mode === "month" && (
          <>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-lg px-3 py-2 text-sm outline-none"
              style={{ background: "var(--d-surface)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
            >
              {MONTHS.map((name, i) => (
                <option key={name} value={i + 1}>{name}</option>
              ))}
            </select>
            {monthList.length > 0 && <SectionLabel>{monthList.length} feast{monthList.length === 1 ? "" : "s"} in {MONTHS[month - 1]}</SectionLabel>}
            <div className="space-y-2">
              {monthList.map((f) => <Card key={feastKey(f)} f={f} />)}
            </div>
            {monthList.length === 0 && (
              <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>No entries for this month yet.</p>
            )}
          </>
        )}

        {mode === "search" && (
          <>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 'travelers', 'students', 'lost causes', 'healing'..."
              className="w-full rounded-lg px-3 py-2 text-sm outline-none"
              style={{ background: "var(--d-surface)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
            />
            <div className="space-y-2">
              {searchResults.map((f) => <Card key={feastKey(f)} f={f} />)}
            </div>
            {query.trim() && searchResults.length === 0 && (
              <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>No patron found for "{query}" in this curated set.</p>
            )}
          </>
        )}

        {mode === "favorites" && (
          <>
            <div className="space-y-2">
              {favorites.map((f) => <Card key={feastKey(f)} f={f} />)}
            </div>
            {favorites.length === 0 && (
              <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>
                No favorited feasts yet — star one from any tab.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
