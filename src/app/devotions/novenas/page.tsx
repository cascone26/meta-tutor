"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NOVENAS, Novena } from "@/lib/devotions-content/novenas";
import { getTodaySuggestions, TodaySuggestions } from "@/lib/devotions/novena-logic";
import { startNovena } from "@/lib/devotions/novena-progress";
import { getFavorites, isFavoriteNovena, toggleFavoriteNovena } from "@/lib/devotions/favorites";
import { StarFilledIcon, StarOutlineIcon } from "@/components/devotions/DevotionsIcons";
import { SectionLabel, AnchorBadge } from "@/components/devotions/DevotionsUI";

const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: "0.4rem 0.75rem",
  borderRadius: "9999px",
  fontSize: "0.85rem",
  background: active ? "var(--d-accent-wash)" : "transparent",
  color: active ? "var(--d-accent)" : "var(--d-muted)",
});

function NovenaCard({
  n,
  isFav,
  onToggleFav,
}: {
  n: Novena;
  isFav: boolean;
  onToggleFav: () => void;
}) {
  return (
    <div className="d-card p-4">
      <div className="flex items-start justify-between gap-3">
        <Link href={`/devotions/novenas/${n.id}`} className="flex-1 min-w-0">
          <p className="font-medium" style={{ color: "var(--d-text)" }}>{n.title}</p>
          <p className="mt-0.5 text-sm" style={{ color: "var(--d-muted)" }}>{n.subtitle}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
              {n.lengthDays} days
            </span>
            <AnchorBadge anchor={n.anchor} />
            {n.intentionTags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}>
                {t}
              </span>
            ))}
          </div>
        </Link>
        <button onClick={onToggleFav} aria-label="Toggle favorite" className="d-icon-btn shrink-0" style={{ color: "var(--d-accent)" }}>
          {isFav ? <StarFilledIcon size={18} /> : <StarOutlineIcon size={18} />}
        </button>
      </div>
    </div>
  );
}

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

  const feastAnchored = filtered.filter((n) => n.anchor === "feast");
  const moveable = filtered.filter((n) => n.anchor === "liturgical");
  const anytime = filtered.filter((n) => n.anchor === "anytime");

  const favorites = NOVENAS.filter((n) => favIds.includes(n.id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--d-text)" }}>Novenas</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--d-muted)" }}>{NOVENAS.length} prayer plans — 9, 33, and 54 days</p>
      </div>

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
        <div className="space-y-5">
          {suggestions.feastsToday.length > 0 && (
            <section>
              <SectionLabel tone="accent">Today's Feast</SectionLabel>
              <div className="d-card p-4" style={{ borderColor: "var(--d-accent)" }}>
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
            </section>
          )}

          {suggestions.activeFeastCountdowns.length > 0 && (
            <section>
              <SectionLabel tone="accent">Worth Praying Right Now</SectionLabel>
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
            </section>
          )}

          {suggestions.userActiveNovenas.length > 0 && (
            <section>
              <SectionLabel>Your Active Novenas</SectionLabel>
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
            </section>
          )}

          {suggestions.activeFeastCountdowns.length === 0 && suggestions.feastsToday.length === 0 && (
            <section>
              <SectionLabel>Nothing Urgent Today — Something to Pray Anyway</SectionLabel>
              <div className="d-card p-4">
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
            </section>
          )}
        </div>
      )}

      {tab === "browse" && (
        <div className="space-y-5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, patronage, or intention (e.g. 'lost causes', 'healing')..."
            className="w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={{ background: "var(--d-surface)", border: "1px solid var(--d-border)", color: "var(--d-text)" }}
          />

          {feastAnchored.length > 0 && (
            <section>
              <SectionLabel>Feast-Anchored ({feastAnchored.length})</SectionLabel>
              <div className="space-y-2">
                {feastAnchored.map((n) => (
                  <NovenaCard key={n.id} n={n} isFav={isFavoriteNovena(n.id)} onToggleFav={() => handleToggleFav(n.id)} />
                ))}
              </div>
            </section>
          )}

          {moveable.length > 0 && (
            <section>
              <SectionLabel>Moveable Feasts ({moveable.length})</SectionLabel>
              <div className="space-y-2">
                {moveable.map((n) => (
                  <NovenaCard key={n.id} n={n} isFav={isFavoriteNovena(n.id)} onToggleFav={() => handleToggleFav(n.id)} />
                ))}
              </div>
            </section>
          )}

          {anytime.length > 0 && (
            <section>
              <SectionLabel>Pray Anytime ({anytime.length})</SectionLabel>
              <div className="space-y-2">
                {anytime.map((n) => (
                  <NovenaCard key={n.id} n={n} isFav={isFavoriteNovena(n.id)} onToggleFav={() => handleToggleFav(n.id)} />
                ))}
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm" style={{ color: "var(--d-muted)" }}>No novenas match that search.</p>
          )}
        </div>
      )}

      {tab === "favorites" && (
        <div className="space-y-2">
          {favorites.map((n) => (
            <NovenaCard key={n.id} n={n} isFav onToggleFav={() => handleToggleFav(n.id)} />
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
