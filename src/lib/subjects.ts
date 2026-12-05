export type SubjectSection = "priority" | "faith" | "enrichment";

export type Subject = {
  id: string;
  name: string;
  tagline: string;
  href: string;
  accent: string;
  accentDark: string;
  bg: string;
  status: "live" | "building";
  /** Which labeled subsection this renders under on the hub. */
  section: SubjectSection;
  /** Route stays live (Cris can still use /metaphysics directly) — just not listed on Jacob's hub. */
  hiddenFromHub?: boolean;
};

// Hub subsection labels/order (Jacob, 2026-12-05: the hub had grown into one flat
// undifferentiated list of subjects — "better organization and subsections").
// Priority leads because it's deadline-driven (Praxis/Feb 1 2027); Faith and
// Enrichment are stable, lower-pressure categories.
export const SECTION_META: Record<SubjectSection, { label: string }> = {
  priority: { label: "Priority" },
  faith: { label: "Faith" },
  enrichment: { label: "Enrichment" },
};
export const SECTION_ORDER: SubjectSection[] = ["priority", "faith", "enrichment"];

// An "umbrella" owns multiple stations under one roof (e.g. RCA owns 10 classes) and
// has its own sub-landing page, distinct from a standalone single-station subject above.
export type Umbrella = {
  id: string;
  name: string;
  tagline: string;
  href: string;
  accent: string;
  accentDark: string;
  status: "live" | "building";
};

export const umbrellas: Umbrella[] = [
  {
    id: "rca",
    name: "Regina Caeli (KSC)",
    tagline: "Teaching hub — schedule, lesson plans, prep for all 10 classes (incl. Latin)",
    href: "/rca",
    accent: "#3f7ea6",
    accentDark: "#7ec8e3",
    status: "building",
  },
  {
    id: "veritas",
    name: "Veritas",
    tagline: "Catholic theology & apologetics — Library, Ask Aquinas, Daily Question, Flashcards, Objection Handler, Debate Prep",
    href: "/veritas",
    accent: "#b8793a",
    accentDark: "#d9a05c",
    status: "live",
  },
  {
    id: "trivia",
    name: "Trivia",
    tagline: "General Trivia (12 categories) + Harry Potter — spaced-repetition learning, daily challenges",
    href: "/trivia",
    accent: "#ec4899",
    accentDark: "#f472b6",
    status: "live",
  },
];

export const subjects: Subject[] = [
  {
    id: "praxis",
    name: "Praxis",
    tagline: "GCU licensure exam prep — PRIORITY #1, Feb 1 2027 deadline. Practice banks + real ETS registration info",
    href: "/praxis",
    accent: "#c85050",
    accentDark: "#e07a7a",
    bg: "#1a1010",
    status: "live",
    section: "priority",
  },
  {
    id: "devotions",
    name: "Devotions",
    tagline: "Personal novena & prayer companion — day-by-day novenas, feast days, patron saints",
    href: "/devotions",
    accent: "#d4a853",
    accentDark: "#b8873a",
    bg: "#120d08",
    status: "live",
    section: "faith",
  },
  {
    id: "metaphysics",
    name: "Thomistic Metaphysics",
    tagline: "Active-recall study assistant for Cris's course",
    href: "/metaphysics",
    accent: "#7c6b9a",
    accentDark: "#a594c0",
    bg: "#f8f7f4",
    status: "live",
    section: "faith",
    hiddenFromHub: true,
  },
  {
    id: "chess",
    name: "Chess",
    tagline: "Play, get engine-analyzed, drill your actual weaknesses",
    href: "/chess",
    accent: "#3f6b4f",
    accentDark: "#6fae82",
    bg: "#0f1a14",
    status: "building",
    section: "enrichment",
  },
  {
    id: "riemann",
    name: "Riemann Hypothesis",
    tagline: "Zero to real understanding — 12 lessons, self-paced",
    href: "/riemann",
    accent: "#c9a24d",
    accentDark: "#e0c07a",
    bg: "#141a2e",
    status: "live",
    section: "enrichment",
  },
  {
    id: "latin-lab",
    name: "Latin Lab",
    tagline: "Research-based, comprehensible-input Latin — separate from RCA's Latin, adaptive by design",
    href: "/latin-lab",
    accent: "#c17a3a",
    accentDark: "#c17a3a",
    bg: "#1a1410",
    status: "live",
    section: "enrichment",
  },
  {
    id: "guitar",
    name: "Guitar",
    tagline: "Live mic tuner + chord trainer, a real curriculum, and play-along practice",
    href: "/guitar",
    accent: "#b8793a",
    accentDark: "#d9a05c",
    bg: "#1a1410",
    status: "live",
    section: "enrichment",
  },
];

// Root "/" is the hub landing page now (moved from /hub, which permanently redirects
// there). Cris's Metaphysics chat moved to /metaphysics so it keeps its own Nav/Prayer/
// Onboarding chrome — everything under here is the chrome-free hub-shell instead.
// Latin lives inside the RCA umbrella now (it's his actual RCA class, First Form
// Latin 6) — /latin permanently redirects there via next.config.ts, kept in the
// hub-shell prefix list so the redirect still gets the chrome-free treatment mid-flight.
const HUB_SHELL_PREFIXES = ["/", "/hub", "/chess", "/devotions", "/latin", "/latin-lab", "/praxis", "/rca", "/riemann", "/trivia", "/learner-profile", "/veritas", "/guitar"];

export function isHubShellRoute(pathname: string): boolean {
  return HUB_SHELL_PREFIXES.some((p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/")));
}
