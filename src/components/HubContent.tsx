"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { subjects, SECTION_ORDER, SECTION_META, type Subject, type SubjectSection } from "@/lib/subjects";
import { SUBJECT_CONTENT_COUNTS } from "@/lib/subject-content-counts";

function ContentCountBadge({ id, t }: { id: string; t: { badgeBg: string; badgeText: string } }) {
  const c = SUBJECT_CONTENT_COUNTS[id];
  if (!c) return null;
  return (
    <span
      className="text-[10px] ml-2 px-1.5 py-0.5 rounded-full font-medium"
      style={{ background: t.badgeBg, color: t.badgeText }}
    >
      {c.count} {c.label}
    </span>
  );
}

type ThemeId = "dark" | "light";

const THEMES: Record<ThemeId, {
  pageBg: string; text: string; eyebrow: string; muted: string; headlineGradient: string;
  cardBg: string; cardBorder: string; badgeBg: string; badgeText: string;
  toggleBg: string; toggleBorder: string; toggleIcon: string;
  orb1: string; orb2: string; orb3: string;
  cardShadow: string; cardHighlight: string; cardSurface: string;
}> = {
  dark: {
    pageBg: "radial-gradient(ellipse 120% 80% at 50% -10%, #1c1f2e 0%, #0a0a0d 55%, #060607 100%)",
    text: "#eceae6", eyebrow: "#6f7a8f", muted: "#8a90a3",
    headlineGradient: "linear-gradient(90deg, #eceae6 0%, #cbd6e6 45%, #b8c8dc 100%)",
    cardBg: "rgba(255,255,255,0.035)", cardBorder: "rgba(255,255,255,0.08)",
    badgeBg: "rgba(255,255,255,0.06)", badgeText: "#8a8580",
    toggleBg: "rgba(255,255,255,0.06)", toggleBorder: "rgba(255,255,255,0.12)", toggleIcon: "#e0c07a",
    orb1: "#3f6b4f66", orb2: "#7c6b9a5c", orb3: "#c9a24d44",
    // Depth tokens — a resting shadow lifts cards off the page; the inset top
    // highlight gives the glass a lit edge. cardSurface is the neutral glass fill
    // blended under the per-subject accent tint.
    cardShadow: "0 6px 28px -10px rgba(0,0,0,0.6)",
    cardHighlight: "inset 0 1px 0 rgba(255,255,255,0.09)",
    cardSurface: "rgba(255,255,255,0.045)",
  },
  light: {
    pageBg: "radial-gradient(ellipse 120% 80% at 50% -10%, #eef4fb 0%, #f6f4ee 55%, #fbfaf6 100%)",
    text: "#2b2e36", eyebrow: "#8a8f9c", muted: "#5f6570",
    headlineGradient: "linear-gradient(90deg, #2b2e36 0%, #46536b 45%, #55647a 100%)",
    cardBg: "rgba(255,255,255,0.72)", cardBorder: "rgba(30,32,40,0.09)",
    badgeBg: "rgba(30,32,40,0.06)", badgeText: "#6b7280",
    toggleBg: "rgba(30,32,40,0.05)", toggleBorder: "rgba(30,32,40,0.1)", toggleIcon: "#c9843a",
    orb1: "#3f6b4f2e", orb2: "#7c6b9a28", orb3: "#c9a24d2e",
    cardShadow: "0 8px 24px -10px rgba(40,55,90,0.20)",
    cardHighlight: "inset 0 1px 0 rgba(255,255,255,0.7)",
    cardSurface: "rgba(255,255,255,0.78)",
  },
};

const THEME_KEY = "hub-theme";

// Sections with exactly one live item today render as a single full-width "hero"
// card (bigger, gradient-tinted) instead of squeezing into the 2-col grid the
// multi-item sections use — gives Teaching the visual weight a job deserve,
// same treatment the old "Umbrella" cards had before that label got dropped
// (2026-12-05: "the umbrella term is honestly a little confusing bc it doesnt
// rly mean anything"). The "Priority" hero section (Praxis) was retired
// 2026-12-15 once the exam was passed.
const HERO_SECTIONS = new Set<SubjectSection>(["teaching"]);

export default function HubContent({ firstName }: { firstName: string | null }) {
  const [theme, setTheme] = useState<ThemeId>("dark");
  const [greeting, setGreeting] = useState("Welcome back");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY);
    const h = new Date().getHours();
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    } else {
      // No saved preference — default to light during the day (6am-6pm), dark at night.
      setTheme(h >= 6 && h < 18 ? "light" : "dark");
    }
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  const t = THEMES[theme];
  const visibleSubjects = subjects.filter((s) => !s.hiddenFromHub);
  const sections = SECTION_ORDER.map((id) => ({
    id,
    label: SECTION_META[id].label,
    items: visibleSubjects.filter((s) => s.section === id),
  })).filter((s) => s.items.length > 0);

  // Flat running index across every section's cards, capped, so a long section's
  // last card still reveals within the page's own "loaded" window instead of
  // fading in over a second-plus.
  let cardIndex = 0;

  return (
    <div
      className="h-full overflow-y-auto relative px-4 py-14"
      style={{ background: t.pageBg, color: t.text, transition: "background 0.4s ease, color 0.4s ease" }}
    >
      {/* Ambient floating glow orbs — the "movement" layer, purely decorative */}
      <div aria-hidden className="pointer-events-none absolute rounded-full" style={{ width: 520, height: 520, top: "-10%", left: "2%", background: `radial-gradient(circle, ${t.orb1} 0%, transparent 70%)`, filter: "blur(70px)", animation: "floatSlow 14s ease-in-out infinite" }} />
      <div aria-hidden className="pointer-events-none absolute rounded-full" style={{ width: 460, height: 460, bottom: "-8%", right: "4%", background: `radial-gradient(circle, ${t.orb2} 0%, transparent 70%)`, filter: "blur(70px)", animation: "floatSlower 18s ease-in-out infinite" }} />
      <div aria-hidden className="pointer-events-none absolute rounded-full" style={{ width: 380, height: 380, top: "38%", right: "18%", background: `radial-gradient(circle, ${t.orb3} 0%, transparent 70%)`, filter: "blur(80px)", animation: "floatSlow 20s ease-in-out infinite reverse" }} />
      {/* Fine grain overlay — premium texture that keeps the large flat gradients from
          looking like dead plastic. Inline SVG fractal noise, very low opacity. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0" style={{ opacity: theme === "dark" ? 0.05 : 0.03, mixBlendMode: "overlay", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

      <button
        onClick={toggleTheme}
        aria-label="Toggle light/dark theme"
        className="fixed top-5 right-5 z-20 flex items-center justify-center rounded-full transition-transform hover:scale-110"
        style={{ width: 40, height: 40, background: t.toggleBg, border: `1px solid ${t.toggleBorder}` }}
      >
        {theme === "dark" ? <MoonIcon color={t.toggleIcon} /> : <SunIcon color={t.toggleIcon} />}
      </button>

      <div className="w-full max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-8" style={{ animation: "fadeUpIn 0.7s cubic-bezier(0.16,1,0.3,1) both" }}>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] mb-3" style={{ color: t.eyebrow }}>
            Meta Tutor
          </p>
          <h1
            className="text-4xl font-bold mb-3 tracking-tight"
            style={{
              backgroundImage: t.headlineGradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            {mounted && firstName ? `${greeting}, ${firstName}.` : "Where to today?"}
          </h1>
          <p className="text-sm" style={{ color: t.muted }}>
            {mounted && firstName ? "Where to today?" : "Pick a subject. Each one tracks your progress and tells you what to work on."}
          </p>
        </div>

        <Link
          href="/learner-profile"
          className="group flex items-center justify-center gap-2 rounded-full px-4 py-2 mb-7 text-xs font-medium transition-all duration-300 mx-auto w-fit"
          style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}`, color: t.muted }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#8a9bd8", boxShadow: "0 0 8px #8a9bd8" }} />
          Your Learning Profile
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </Link>

        {sections.map((sec) => {
          const isHero = HERO_SECTIONS.has(sec.id) && sec.items.length === 1;
          return (
            <div key={sec.id} className="mb-7 last:mb-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-2 px-1" style={{ color: t.eyebrow }}>
                {sec.label}
              </p>
              <div className={isHero ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
                {sec.items.map((s) => {
                  const i = cardIndex++;
                  const delay = `${140 + Math.min(i, 8) * 55}ms`;
                  return isHero ? (
                    <HeroCard key={s.id} s={s} t={t} delay={delay} />
                  ) : (
                    <SubjectCard key={s.id} s={s} t={t} delay={delay} />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeroCard({ s, t, delay }: { s: Subject; t: (typeof THEMES)["dark"]; delay: string }) {
  const restShadow = `${t.cardShadow}, ${t.cardHighlight}`;
  const hoverShadow = `0 18px 48px -12px ${s.accent}66, ${t.cardHighlight}`;
  return (
    <Link
      href={s.href}
      className="group relative flex items-center justify-between rounded-2xl px-6 py-6 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${s.accent}2e 0%, ${s.accent}12 38%, ${t.cardSurface} 100%)`,
        border: `1px solid ${s.accent}66`,
        backdropFilter: "blur(16px)",
        animation: "fadeUpIn 0.6s cubic-bezier(0.16,1,0.3,1) both",
        animationDelay: delay,
        boxShadow: restShadow,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = hoverShadow)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = restShadow)}
    >
      {/* accent wash bleeding from the icon corner — adds depth/light source */}
      <span aria-hidden className="pointer-events-none absolute -top-10 -left-6 w-40 h-40 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-90" style={{ background: `radial-gradient(circle, ${s.accent}40 0%, transparent 70%)`, filter: "blur(24px)" }} />
      <div className="flex items-center gap-4 relative z-10">
        <span
          className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: `linear-gradient(145deg, ${s.accent}3a, ${s.accent}18)`, color: s.accentDark, border: `1px solid ${s.accent}4d`, boxShadow: `0 4px 14px -4px ${s.accent}55` }}
        >
          <SubjectIcon id={s.id} size={23} />
        </span>
        <div>
          <span className="font-semibold text-lg tracking-tight">{s.name}</span>
          <ContentCountBadge id={s.id} t={t} />
          <p className="text-[13px] mt-1" style={{ color: t.muted }}>{s.tagline}</p>
        </div>
      </div>
      <span className="text-lg shrink-0 relative z-10 transition-transform duration-300 group-hover:translate-x-1" style={{ color: s.accentDark }}>
        →
      </span>
    </Link>
  );
}

function SubjectCard({ s, t, delay }: { s: Subject; t: (typeof THEMES)["dark"]; delay: string }) {
  // Every card carries its subject's accent (tinted glass fill + accent-lit border)
  // with a resting shadow + inset highlight, so the grid reads as depth and color,
  // not a flat monochrome list. Hover deepens the accent and lifts further.
  const restShadow = `${t.cardShadow}, ${t.cardHighlight}`;
  const hoverShadow = `0 16px 38px -12px ${s.accent}66, ${t.cardHighlight}`;
  return (
    <Link
      href={s.href}
      className="group relative flex items-center gap-3.5 rounded-2xl px-4 py-4 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      style={{
        background: `linear-gradient(145deg, ${s.accent}1c 0%, ${s.accent}0a 42%, ${t.cardSurface} 100%)`,
        border: `1px solid ${s.accent}3a`,
        backdropFilter: "blur(14px)",
        boxShadow: restShadow,
        animation: "fadeUpIn 0.6s cubic-bezier(0.16,1,0.3,1) both",
        animationDelay: delay,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${s.accent}88`;
        e.currentTarget.style.boxShadow = hoverShadow;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${s.accent}3a`;
        e.currentTarget.style.boxShadow = restShadow;
      }}
    >
      <span
        className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ background: `linear-gradient(145deg, ${s.accent}34, ${s.accent}14)`, color: s.accentDark, border: `1px solid ${s.accent}40`, boxShadow: `0 3px 10px -3px ${s.accent}4d` }}
      >
        <SubjectIcon id={s.id} size={19} />
      </span>
      <div className="min-w-0 flex-1">
        <span className="font-semibold text-sm tracking-tight">{s.name}</span>
        {s.status === "building" && (
          <span
            className="text-[10px] ml-2 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-wide"
            style={{ background: t.badgeBg, color: t.badgeText }}
          >
            Building
          </span>
        )}
        <ContentCountBadge id={s.id} t={t} />
        <p className="text-xs mt-0.5 line-clamp-2" style={{ color: t.muted }}>{s.tagline}</p>
      </div>
      <span className="text-sm shrink-0 opacity-50 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" style={{ color: s.accentDark }}>
        →
      </span>
    </Link>
  );
}

function MoonIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
    </svg>
  );
}

function SunIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </svg>
  );
}

// One small monoline glyph per subject — the hub was all identical dots before,
// which read as flat no matter how the cards were organized into sections.
function SubjectIcon({ id, size }: { id: string; size: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (id) {
    case "rca":
      return <svg {...common}><path d="M12 3L2 8l10 5 10-5-10-5z" /><path d="M6 10.5V16c0 1 2.7 3 6 3s6-2 6-3v-5.5" /></svg>;
    case "praxis":
      return <svg {...common}><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 3.5h6a1 1 0 011 1V6H8V4.5a1 1 0 011-1z" /><path d="M9 12l2 2 4-4" /></svg>;
    case "veritas":
      return <svg {...common}><path d="M12 2v5M9 5h6M12 7v15M7 11h10M5 22h14" /></svg>;
    case "devotions":
      return <svg {...common}><path d="M12 21c-4-2.5-8-6-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 3.5C20 15 16 18.5 12 21z" /></svg>;
    case "trivia":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M9.1 9a2.9 2.9 0 015.6 1c0 2-2.9 2.3-2.9 4.2M12 17.2h.01" /></svg>;
    case "chess":
      return <svg {...common}><path d="M9 21h6M10 21v-3.5c0-1 2-1 2-2.5M12 15c-2 0-3-1-3-2.5 0-1.2.8-2 1.8-2.6L9.5 7A2 2 0 0111.3 4h1.4a2 2 0 011.8 3l-1.3 2.9c1 .6 1.8 1.4 1.8 2.6 0 1.5-1 2.5-3 2.5z" /></svg>;
    case "riemann":
      return <svg {...common}><path d="M5 4h14l-7 8 7 8H5l7-8-7-8z" /></svg>;
    case "latin-lab":
      return <svg {...common}><path d="M6 3h9a3 3 0 013 3v15H9a3 3 0 01-3-3V3z" /><path d="M9 21a3 3 0 01-3-3M9 8h6M9 11.5h6" /></svg>;
    case "guitar":
      return <svg {...common}><circle cx="9" cy="16" r="4.5" /><path d="M12.3 12.7L18 4m0 0l2 1-1 2m-1-3l-3.5 5" /></svg>;
    case "mythology":
      // Classical column: wide capital + abacus, fluted shaft, wide base.
      return <svg {...common}><path d="M5 5h14M7 8h10M9 8v9M15 8v9M7 17h10M5 20h14" /></svg>;
    case "speed-reading":
      // Open book with motion lines — reading, fast.
      return <svg {...common}><path d="M12 7.5v11M12 7.5C10.7 6.6 8.5 6 6 6v10.5c2.5 0 4.7.6 6 1.5M12 7.5c1.3-.9 3.5-1.5 6-1.5v10.5c-2.5 0-4.7.6-6 1.5" /><path d="M2 9.5h2.2M2 13h3" /></svg>;
    case "gcu":
      // Certificate with an award seal + ribbon — licensure/credential.
      return <svg {...common}><rect x="3.5" y="3.5" width="12.5" height="14" rx="1.5" /><path d="M6.5 7.5h6.5M6.5 10.5h6.5M6.5 13.5h4" /><circle cx="17" cy="15.5" r="3.2" /><path d="M15.2 18l-.9 3.5 2.7-1.4 2.7 1.4-.9-3.5" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="4" /></svg>;
  }
}
