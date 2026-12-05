"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { BackIcon, HomeIcon, PrayingHandsIcon, CalendarIcon, ScrollIcon, BeadsIcon, OpenBookIcon, MenuIcon, CloseIcon, SunIcon, MoonIcon } from "./DevotionsIcons";

const NAV_ITEMS = [
  { href: "/devotions", label: "Home", icon: HomeIcon },
  { href: "/devotions/novenas", label: "Novenas", icon: PrayingHandsIcon },
  { href: "/devotions/chaplets", label: "Chaplets & Litanies", icon: BeadsIcon },
  { href: "/devotions/lectio", label: "Daily Contemplation", icon: OpenBookIcon },
  { href: "/devotions/calendar", label: "Feast Days & Patron Saints", icon: CalendarIcon },
  { href: "/devotions/history", label: "Prayer History", icon: ScrollIcon },
];

const TITLES: Record<string, string> = {
  "/devotions": "Devotions",
  "/devotions/novenas": "Novenas",
  "/devotions/chaplets": "Chaplets & Litanies",
  "/devotions/lectio": "Daily Contemplation",
  "/devotions/calendar": "Feast Days & Patron Saints",
  "/devotions/history": "Prayer History",
};

export default function DevotionsNav({ title }: { title?: string }) {
  const router = useRouter();
  const pathname = usePathname() ?? "/devotions";
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("meta-tutor-theme", next ? "dark" : "light");
    } catch {}
  }

  // Pre-existing (not new) hydration mismatch, found auditing this file: on a
  // hard load of any route other than the bare /devotions root, the SSR pass
  // renders this header as if pathname were "/devotions" (title "Devotions",
  // back button -> "/"), then the real pathname kicks in on the client and
  // React has to redo the whole subtree. Gating both derived values behind
  // `mounted` (same flag already used for the dark/light toggle just above)
  // makes the server and first client paint agree — title/back-link correct
  // itself one tick after mount instead of ever mismatching.
  const isHome = mounted ? pathname === "/devotions" : true;
  const resolvedTitle = mounted
    ? title ?? TITLES[pathname] ?? (pathname.startsWith("/devotions/novenas/") ? "Novena" : "Devotions")
    : "Devotions";

  return (
    <>
      <header
        className="sticky top-0 z-30 backdrop-blur-md"
        style={{ background: "var(--d-nav-bg)", borderBottom: "1px solid var(--d-border)" }}
      >
        <div className="max-w-2xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {isHome ? (
              <Link href="/" aria-label="Back to Meta Tutor" className="d-icon-btn">
                <BackIcon size={18} />
              </Link>
            ) : (
              <button onClick={() => router.back()} aria-label="Back" className="d-icon-btn">
                <BackIcon size={18} />
              </button>
            )}
            <span className="font-semibold text-sm truncate" style={{ color: "var(--d-text)" }}>{resolvedTitle}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {mounted && (
              <button onClick={toggleTheme} aria-label="Toggle theme" className="d-icon-btn">
                {dark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
              </button>
            )}
            <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="d-icon-btn">
              <MenuIcon size={18} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end"
          style={{ background: "rgba(10,8,4,0.5)", animation: "fadeUpIn 0.18s ease both" }}
          onClick={() => setMenuOpen(false)}
        >
          <nav
            className="w-72 max-w-[85vw] h-full p-4 overflow-y-auto"
            style={{ background: "var(--d-surface)", borderLeft: "1px solid var(--d-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--d-muted)" }}>Devotions</span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="d-icon-btn">
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors"
                    style={{
                      background: active ? "var(--d-accent-wash)" : "transparent",
                      color: active ? "var(--d-accent-dark)" : "var(--d-text)",
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
