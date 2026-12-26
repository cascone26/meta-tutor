// Two-account access control: Jacob (admin, sees everything) and Cristian (scoped to his
// own Metaphysics-suite pages only). No hardcoded fallback on purpose — this repo is public,
// and a real personal email baked into source as a "sensible default" is still a real email
// published to anyone who looks. Set JACOB_EMAIL/CRISTIAN_EMAIL in every environment that
// needs real auth (Vercel Production/Preview, and .env.local for local dev); missing either
// one fails loudly at import time instead of silently matching nobody.
export type Role = "jacob" | "cristian";

function requireEmailEnv(name: "JACOB_EMAIL" | "CRISTIAN_EMAIL"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `${name} is not set — access.ts can't resolve roles without it. Set it in .env.local ` +
        `for local dev, and in Vercel's Production/Preview env vars for deployed environments.`
    );
  }
  return value.toLowerCase();
}

const JACOB_EMAIL = requireEmailEnv("JACOB_EMAIL");
const CRISTIAN_EMAIL = requireEmailEnv("CRISTIAN_EMAIL");

export function roleForEmail(email: string | null | undefined): Role | null {
  if (!email) return null;
  const normalized = email.toLowerCase();
  if (normalized === JACOB_EMAIL) return "jacob";
  if (normalized === CRISTIAN_EMAIL) return "cristian";
  return null;
}

export function isAllowedEmail(email: string | null | undefined): boolean {
  return roleForEmail(email) !== null;
}

// Jacob's hub-shell (personal learning: RCA teaching prep, chess, trivia, riemann) plus its
// API routes. Cristian's login is redirected away from all of these; Jacob (role "jacob") is
// never restricted, so he keeps full access to Cristian's Metaphysics-suite pages too.
export const JACOB_ONLY_PREFIXES = [
  "/",
  "/hub",
  "/chess",
  "/latin",
  "/latin-lab",
  "/rca",
  "/riemann",
  "/trivia",
  "/praxis",
  "/api/rca-chat",
  "/api/rca-grading",
  "/api/rca-pacing",
  "/api/rca-progress",
  "/api/rca-understanding",
  "/api/chess-coach",
  "/api/riemann-chat",
  "/api/riemann-understanding",
  "/api/trivia-generate",
  "/api/trivia-progress",
  "/api/latin-lab",
  "/api/latin-progress",
  "/api/rca-custom-vocab",
  "/guitar",
  "/mythology",
  "/speed-reading",
  "/gcu",
  "/veritas",
  "/api/veritas-chat",
  "/api/veritas-daily",
  "/api/veritas-debate",
  "/api/veritas-flashcard",
  "/api/veritas-objection",
  "/api/veritas-simulator-atheist",
  "/api/veritas-simulator-protestant",
  "/api/veritas-simulator-muslim",
  "/api/veritas-simulator-orthodox",
  "/api/veritas-simulator-secular",
  // NOTE: /api/subject-progress is deliberately NOT here even though RCA (Jacob-only)
  // uses it — as of 2026-08-30 Cristian's Metaphysics quiz-history/wrong-answers (see
  // src/lib/study-history.ts, src/lib/wrong-answers.ts) were migrated onto this same
  // route too. It's safe to share: every query is scoped server-side by the session's
  // own email (src/app/api/subject-progress/route.ts), never by client input. Blocking
  // it here would silently break Cristian's progress tracking — proxy.ts's matcher
  // covers /api/* (only /api/auth is excluded), so this list gates API routes too, not
  // just pages. Found while wiring up Latin Lab's own new routes, 2026-08-30.
  //
  // NOTE: /api/learner-profile (Tutor Core, 2026-08-30) is deliberately NOT here either,
  // same reasoning — scoped server-side by session email, meant to work for any subject's
  // SubjectProgressAdapter (Cristian's Metaphysics included, once it adopts one).
];

export function isJacobOnlyPath(pathname: string): boolean {
  return JACOB_ONLY_PREFIXES.some((p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/")));
}

// Routes anyone can hit with no Google login at all — for sending a link to people outside
// the two-account allowlist. Only add a route here if it has zero AI-call dependency (this repo
// rides Jacob's own Claude Max OAuth quota, so a public route must not be able to spend it) and
// zero write access to another user's data. Harry Potter trivia qualifies: QuizRunner is fully
// client-side against the static src/lib/trivia-questions/harry-potter.ts bank, no fetch calls
// at all; the hub page's one GET to /api/trivia-progress is session-scoped and already degrades
// to showing 0/0 stats (try/catch) when there's no session, so anonymous visitors just don't get
// a lifetime-stats readout — not an error. /showcase predates this list; folded in for one
// source of truth.
export const PUBLIC_PREFIXES = [
  "/showcase",
  "/trivia/harry-potter",
  "/trivia/fantastic-beasts",
  "/trivia/cursed-child",
  "/trivia/hp-behind-scenes",
  "/trivia/jk-rowling",
  "/trivia/wizarding-world",
];

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export const CRISTIAN_HOME = "/metaphysics";
