export type SubjectSection = "teaching" | "faith" | "enrichment";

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
// undifferentiated list, then a follow-up the same day: the old "Umbrella" badge
// "doesn't rly mean anything" — dropped that distinction entirely and folded
// Regina Caeli/Veritas/Trivia into real theme-based sections instead of a
// structural "owns multiple sub-pages" one no one but the codebase cared about.
// Teaching leads (it's his actual job); Faith and Enrichment are stable,
// lower-pressure categories. The "Priority" section (Praxis/Feb 1 2027 exam
// prep) was retired 2026-12-15 once Praxis was passed — Praxis folded into
// Enrichment alongside the other personal subjects.
export const SECTION_META: Record<SubjectSection, { label: string }> = {
  teaching: { label: "Teaching" },
  faith: { label: "Faith" },
  enrichment: { label: "Enrichment" },
};
export const SECTION_ORDER: SubjectSection[] = ["teaching", "faith", "enrichment"];

export const subjects: Subject[] = [
  {
    id: "rca",
    name: "Regina Caeli (KSC)",
    tagline: "Teaching hub — schedule, lesson plans, prep for all 10 classes (incl. Latin)",
    href: "/rca",
    accent: "#3f7ea6",
    accentDark: "#7ec8e3",
    bg: "#0a1420",
    status: "live",
    section: "teaching",
  },
  {
    // Archived from the hub 2026-12-15 — Praxis passed all 4 subtests, exam prep
    // is done. Route + data stay live (not deleted), just no longer surfaced.
    id: "praxis",
    name: "Praxis",
    tagline: "GCU licensure exam prep — passed all 4 subtests 12/15/26. Practice banks + real ETS registration info",
    href: "/praxis",
    accent: "#c85050",
    accentDark: "#e07a7a",
    bg: "#1a1010",
    status: "live",
    section: "enrichment",
    hiddenFromHub: true,
  },
  {
    id: "veritas",
    name: "Veritas",
    tagline: "Catholic theology & apologetics — Library, Ask Aquinas, Daily Question, Flashcards, Objection Handler, Debate Prep",
    href: "/veritas",
    accent: "#b8793a",
    accentDark: "#d9a05c",
    bg: "#1c1712",
    status: "live",
    section: "faith",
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
    id: "trivia",
    name: "Trivia",
    tagline: "General Trivia (12 categories) + Harry Potter — spaced-repetition learning, daily challenges",
    href: "/trivia",
    accent: "#ec4899",
    accentDark: "#f472b6",
    bg: "#1c1016",
    status: "live",
    section: "enrichment",
  },
  {
    id: "chess",
    name: "Chess",
    tagline: "Play, get engine-analyzed, drill your actual weaknesses",
    href: "/chess",
    accent: "#3f6b4f",
    accentDark: "#6fae82",
    bg: "#0f1a14",
    status: "live",
    section: "enrichment",
  },
  {
    // Archived from the hub 2026-12-25, same pattern as Praxis (2026-12-15) — route
    // + data stay live, just no longer surfaced.
    id: "riemann",
    name: "Riemann Hypothesis",
    tagline: "Zero to real understanding — 12 lessons, self-paced",
    href: "/riemann",
    accent: "#c9a24d",
    accentDark: "#e0c07a",
    bg: "#141a2e",
    status: "live",
    section: "enrichment",
    hiddenFromHub: true,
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
  {
    id: "mythology",
    name: "Mythology",
    tagline: "Greek, Norse, and Egyptian myth — the gods, the stories, and why they still echo",
    href: "/mythology",
    accent: "#9a7bc0",
    accentDark: "#b89ad8",
    bg: "#16101f",
    status: "live",
    section: "enrichment",
  },
  {
    id: "speed-reading",
    name: "Speed Reading",
    tagline: "RSVP + pacer drills with comprehension checks — read faster without losing the thread",
    href: "/speed-reading",
    accent: "#5566aa",
    accentDark: "#8a9bd8",
    bg: "#0e0f16",
    status: "live",
    section: "enrichment",
  },
  {
    id: "gcu",
    name: "GCU",
    tagline: "Teacher-licensure program prep — ELM coursework support, exam banks, and progress",
    href: "/gcu",
    accent: "#5a3fa6",
    accentDark: "#9a7ee3",
    bg: "#120a20",
    status: "live",
    section: "enrichment",
  },
];

// Root "/" is the hub landing page now (moved from /hub, which permanently redirects
// there). Cris's Metaphysics chat moved to /metaphysics so it keeps its own Nav/Prayer/
// Onboarding chrome — everything under here is the chrome-free hub-shell instead.
// Latin lives inside RCA now (it's his actual RCA class, First Form Latin 6) —
// /latin permanently redirects there via next.config.ts, kept in the hub-shell
// prefix list so the redirect still gets the chrome-free treatment mid-flight.
const HUB_SHELL_PREFIXES = ["/", "/hub", "/chess", "/devotions", "/latin", "/latin-lab", "/praxis", "/rca", "/riemann", "/trivia", "/learner-profile", "/veritas", "/guitar", "/mythology", "/speed-reading", "/gcu"];

export function isHubShellRoute(pathname: string): boolean {
  return HUB_SHELL_PREFIXES.some((p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/")));
}
