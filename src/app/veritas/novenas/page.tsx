"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/veritas/PageHeader";
import SectionStar from "@/components/veritas/SectionStar";
import { getStars } from "@/lib/veritas/stars";
import { NOVENAS, Novena } from "@/data/veritas/novenas";
import { getTodaySuggestions, TodaySuggestions } from "@/lib/veritas/novena-logic";
import { startNovena } from "@/lib/veritas/novena-progress";

function anchorLabel(n: Novena): string {
  if (n.anchor === "feast") return `Leads to ${n.feastName} (${n.feastDate})`;
  if (n.anchor === "liturgical") return "Moveable feast";
  return "Pray anytime";
}

export default function NovenasPage() {
  const [suggestions, setSuggestions] = useState<TodaySuggestions | null>(null);
  const [favIds, setFavIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"today" | "browse" | "favorites">("today");

  const refresh = () => {
    setSuggestions(getTodaySuggestions());
    setFavIds(
      getStars()
        .filter((s) => s.page === "novenas")
        .map((s) => s.key.replace("novenas:", ""))
    );
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleStart = (id: string) => {
    startNovena(id, "manual");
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
    <div className="flex h-full flex-col">
      <PageHeader
        title="Novenas & Devotions"
        subtitle="Nine-day, 33-day, and 54-day prayer plans — start one, track it, star it"
        icon="🙏"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 flex gap-1 border-b border-stone-800 bg-stone-950 px-6 py-2">
          {[
            { id: "today", label: "Today" },
            { id: "browse", label: "Browse All" },
            { id: "favorites", label: `Favorites (${favorites.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                tab === t.id ? "bg-amber-500/10 text-amber-500" : "text-stone-500 hover:text-stone-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="px-6 py-5 space-y-6">
          {tab === "today" && suggestions && (
            <>
              {suggestions.feastsToday.length > 0 && (
                <div className="rounded-xl border border-amber-900/40 bg-amber-950/10 p-4">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                    Today's Feast
                  </p>
                  {suggestions.feastsToday.map((f) => (
                    <div key={f.name} className="mb-2 last:mb-0">
                      <p className="text-base font-semibold text-stone-100">{f.name}</p>
                      <p className="text-sm text-stone-400">{f.blurb}</p>
                      {f.patronOf.length > 0 && (
                        <p className="mt-1 text-xs text-stone-500">Patron of: {f.patronOf.join(", ")}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {suggestions.activeFeastCountdowns.length > 0 && (
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                    Worth Praying Right Now
                  </p>
                  <div className="space-y-2">
                    {suggestions.activeFeastCountdowns.map((c) => (
                      <Link
                        key={c.novena.id}
                        href={`/veritas/novenas/${c.novena.id}`}
                        className="block rounded-xl border border-stone-800 p-4 transition-colors hover:border-amber-800/60"
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-stone-100">{c.novena.title}</p>
                          <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-500">
                            Day {c.dayNumber} of {c.novena.lengthDays}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-stone-500">
                          Countdown to {c.novena.feastName} — {c.novena.days.find((d) => d.day === c.dayNumber)?.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.userActiveNovenas.length > 0 && (
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                    Your Active Novenas
                  </p>
                  <div className="space-y-2">
                    {suggestions.userActiveNovenas.map(({ novena, dayNumber }) => (
                      <Link
                        key={novena.id}
                        href={`/veritas/novenas/${novena.id}`}
                        className="block rounded-xl border border-stone-800 p-4 transition-colors hover:border-stone-700"
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-stone-100">{novena.title}</p>
                          <span className="rounded-full bg-stone-800 px-2 py-0.5 text-xs text-stone-400">
                            Day {dayNumber} of {novena.lengthDays}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {suggestions.activeFeastCountdowns.length === 0 && suggestions.feastsToday.length === 0 && (
                <div className="rounded-xl border border-stone-800 p-4">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                    Nothing Urgent Today — Something to Pray Anyway
                  </p>
                  <p className="font-medium text-stone-100">{suggestions.evergreenPick.title}</p>
                  <p className="mt-1 text-sm text-stone-500">{suggestions.evergreenPick.subtitle}</p>
                  <div className="mt-3 flex gap-2">
                    <Link
                      href={`/veritas/novenas/${suggestions.evergreenPick.id}`}
                      className="rounded-lg bg-amber-600/90 px-3 py-1.5 text-xs font-medium text-stone-950 hover:bg-amber-500"
                    >
                      View Novena
                    </Link>
                    <button
                      onClick={() => handleStart(suggestions.evergreenPick.id)}
                      className="rounded-lg border border-stone-700 px-3 py-1.5 text-xs text-stone-300 hover:border-stone-600"
                    >
                      Start It
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {tab === "browse" && (
            <>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, patronage, or intention (e.g. 'lost causes', 'healing')..."
                className="w-full rounded-lg border border-stone-800 bg-stone-900 px-3 py-2 text-sm text-stone-200 placeholder-stone-600 outline-none focus:border-amber-700"
              />
              <div className="space-y-2">
                {filtered.map((n) => (
                  <div key={n.id} className="rounded-xl border border-stone-800 p-4 transition-colors hover:border-stone-700">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/veritas/novenas/${n.id}`} className="flex-1">
                        <p className="font-medium text-stone-100">{n.title}</p>
                        <p className="mt-0.5 text-sm text-stone-500">{n.subtitle}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-stone-800 px-2 py-0.5 text-[11px] text-stone-400">
                            {n.lengthDays} days
                          </span>
                          <span className="rounded-full bg-stone-800 px-2 py-0.5 text-[11px] text-stone-400">
                            {anchorLabel(n)}
                          </span>
                          {n.intentionTags.slice(0, 3).map((t) => (
                            <span key={t} className="rounded-full bg-stone-800 px-2 py-0.5 text-[11px] text-stone-400">
                              {t}
                            </span>
                          ))}
                        </div>
                      </Link>
                      <SectionStar
                        page="novenas"
                        href={`/veritas/novenas/${n.id}`}
                        sectionId={n.id}
                        title={n.title}
                        summary={n.subtitle}
                        className="text-lg"
                      />
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <p className="py-8 text-center text-sm text-stone-600">No novenas match that search.</p>
                )}
              </div>
            </>
          )}

          {tab === "favorites" && (
            <div className="space-y-2">
              {favorites.map((n) => (
                <Link
                  key={n.id}
                  href={`/veritas/novenas/${n.id}`}
                  className="block rounded-xl border border-stone-800 p-4 transition-colors hover:border-stone-700"
                >
                  <p className="font-medium text-stone-100">{n.title}</p>
                  <p className="mt-0.5 text-sm text-stone-500">{n.subtitle}</p>
                </Link>
              ))}
              {favorites.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-600">
                  No favorites yet — star a novena from the Browse tab.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
