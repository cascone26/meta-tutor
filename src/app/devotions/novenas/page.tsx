"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NOVENAS, Novena } from "@/lib/devotions-content/novenas";
import { getTodaySuggestions, TodaySuggestions } from "@/lib/devotions/novena-logic";
import { startNovena } from "@/lib/devotions/novena-progress";
import { getFavorites, isFavoriteNovena, toggleFavoriteNovena } from "@/lib/devotions/favorites";
import { StarFilledIcon, StarOutlineIcon } from "@/components/devotions/DevotionsIcons";

function anchorLabel(n: Novena): string {
  if (n.anchor === "feast") return `Leads to ${n.feastName} (${n.feastDate})`;
  if (n.anchor === "liturgical") return "Moveable feast";
  return "Pray anytime";
}

const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: "0.4rem 0.75rem",
  borderRadius: "9999px",
  fontSize: "0.85rem",
  background: active ? "var(--d-accent-wash)" : "transparent",
  color: active ? "var(--d-accent)" : "var(--d-muted)",
});

export default function NovenasPage() {
  const [suggestions, setSuggestions] = useState<TodaySuggestions | null>(null);
  const [favIds, setFavIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"today" | "browse" | "favorites">("today");

  const refresh = () => {
    setSuggestions(getTodaySuggestions());
    setFavIds(getFavorites().novenaIds);
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleStart = (id: string) => {
    startNovena(id, "manual");
    refresh();
  };

  const handleToggleFav = (id: string) => {
    toggleFavoriteNovena(id);
    refresh();
  };

  const filtered = NOVENAS.filter((n) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      n.title.toLowerCase().includes(s) ||
      n.subtitle.toLowerCase().includes(s) ||
      n.patronOf.some((p) => p.toLowerCase().includes(s)) ||
      n.intentionTags.some((t) => t.toLowerCase().includes(s))
    );
  });

  const favorites = NOVENAS.filter((n) => favIds.includes(n.id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      <div className="flex gap-1">
        {[
          { id: "today", label: "Today" },
          { id: "browse", label: "Browse All" },
          { id: "favorites", label: `Favorites (${favorites.length})` },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id as typeof tab)} style={tabBtn(tab === t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "today" && suggestions && (
        <div className="space-y-4">
          {suggestions.feastsToday.length > 0 && (
            <div className="d-card p-4" style={{ borderColor: "var(--d-accent)" }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--d-accent)" }}>
                Today's Feast
              </p>
              {suggestions.feastsToday.map((f) => (
                <div key={f.name} className="mb-2 last:mb-0">
                  <p className="text-base font-semibold" style={{ color: "var(--d-text)" }}>{f.name}</p>
                  <p className="text-sm" style={{ color: "var(--d-muted)" }}>{f.blurb}</p>
                  {f.patronOf.length > 0 && (
                    <p className="mt-1 text-xs" style={{ color: "var(--d-muted)" }}>Patron of: {f.patronOf.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {suggestions.activeFeastCountdowns.length > 0 && (
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-accent)" }}>
                Worth Praying Right Now
              </p>
              <div className="space-y-2">
                {suggestions.activeFeastCountdowns.map((c) => (
                  <Link key={c.novena.id} href={`/devotions/novenas/${c.novena.id}`} className="d-card block p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium" style={{ color: "var(--d-text)" }}>{c.novena.title}</p>
                      <span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{ background: "var(--d-accent-wash)", color: "var(--d-accent)" }}>
                        Day {c.dayNumber} of {c.novena.lengthDays}
                      </span>
                    </div>
                    <p className="mt-1 text-sm" style={{ color: "var(--d-muted)" }}>
                      Countdown to {c.novena.feastName} — {c.novena.days.find((d) => d.day === c.dayNumber)?.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {suggestions.userActiveNovenas.length > 0 && (
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>
                Your Active Novenas
              </p>
              <div className="space-y-2">
                {suggestions.userActiveNovenas.map(({ novena, dayNumber }) => (
                  <Link key={novena.id} href={`/devotions/novenas/${novena.id}`} className="d-card block p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium" style={{ color: "var(--d-text)" }}>{novena.title}</p>
                      <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
                        Day {dayNumber} of {novena.lengthDays}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {suggestions.activeFeastCountdowns.length === 0 && suggestions.feastsToday.length === 0 && (
            <div className="d-card p-4">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--d-muted)" }}>
                Nothing Urgent Today — Something to Pray Anyway
              </p>
              <p className="font-medium" style={{ color: "var(--d-text)" }}>{suggestions.evergreenPick.title}</p>
              <p className="mt-1 text-sm" style={{ color: "var(--d-muted)" }}>{suggestions.evergreenPick.subtitle}</p>
              <div className="mt-3 flex gap-2">
                <Link href={`/devotions/novenas/${suggestions.evergreenPick.id}`} className="d-btn">
                  View Novena
                </Link>
                <button onClick={() => handleStart(suggestions.evergreenPick.id)} className="d-btn-ghost">
                  Start It
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "browse" && (
        <div className="space-y-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, patronage, or intention (e.g. 'lost causes', 'healing')..."
            className="w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={{ background: "var(--d-surface)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
          />
          <div className="space-y-2">
            {filtered.map((n) => (
              <div key={n.id} className="d-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/devotions/novenas/${n.id}`} className="flex-1">
                    <p className="font-medium" style={{ color: "var(--d-text)" }}>{n.title}</p>
                    <p className="mt-0.5 text-sm" style={{ color: "var(--d-muted)" }}>{n.subtitle}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
                        {n.lengthDays} days
                      </span>
                      <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
                        {anchorLabel(n)}
                      </span>
                      {n.intentionTags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                  <button onClick={() => handleToggleFav(n.id)} aria-label="Toggle favorite" style={{ color: "var(--d-accent)" }}>
                    {isFavoriteNovena(n.id) ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
                  </button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>No novenas match that search.</p>
            )}
          </div>
        </div>
      )}

      {tab === "favorites" && (
        <div className="space-y-2">
          {favorites.map((n) => (
            <Link key={n.id} href={`/devotions/novenas/${n.id}`} className="d-card block p-4">
              <p className="font-medium" style={{ color: "var(--d-text)" }}>{n.title}</p>
              <p className="mt-0.5 text-sm" style={{ color: "var(--d-muted)" }}>{n.subtitle}</p>
            </Link>
          ))}
          {favorites.length === 0 && (
            <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>
              No favorites yet — star a novena from the Browse tab.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
