import { auth } from "@/auth";
import { isJacobOnlyPath, isPublicPath, roleForEmail, CRISTIAN_HOME } from "@/lib/access";

// Dev-only preview bypass for the local verification harness (scripts/verify-scene.mjs) —
// lets a headless browser render real gated pages without doing real Google OAuth. Gated on
// NODE_ENV !== "production" so it can never activate on a Vercel build, even if someone sent
// the header there.
function isDevPreview(req: { headers: Headers }) {
  return process.env.NODE_ENV !== "production" && req.headers.get("x-dev-preview") === "1";
}

export default auth((req) => {
  if (
    !req.auth &&
    !isDevPreview(req) &&
    !isPublicPath(req.nextUrl.pathname) &&
    req.nextUrl.pathname !== "/login"
  ) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    return Response.redirect(loginUrl);
  }

  // Cristian's account is scoped to the Metaphysics-suite pages only — bounced back home if
  // he hits any of Jacob's hub-shell routes (RCA/chess/trivia/riemann) directly by URL. Jacob's
  // account is never restricted, so he keeps full visibility into Cristian's area too.
  const role = isDevPreview(req) ? "jacob" : roleForEmail(req.auth?.user?.email);
  if (role === "cristian" && isJacobOnlyPath(req.nextUrl.pathname)) {
    return Response.redirect(new URL(CRISTIAN_HOME, req.nextUrl.origin));
  }
});

export const config = {
  // api/preclass-brief is excluded here so the unauthenticated teaching-morning cron
  // (scripts/preclass-brief.mjs, no browser session) can reach it — the route itself
  // then guards on a shared BRIEF_TOKEN, so it isn't actually public. manifest.webmanifest
  // is excluded because the browser's native <link rel="manifest"> fetch doesn't send
  // cookies (a real Chromium behavior, not a bug on our end) — gating it behind auth meant
  // every single page load, for both Jacob and Cristian, logged out or not, got a 302-to-
  // /login response for the manifest and threw a console "Manifest ... Syntax error" on
  // every page, forever. Found 2026-10-09 by actually driving the live app as Jacob and
  // watching the real console, not from a build/typecheck pass. Manifest content itself
  // (app name, icons, theme color) isn't sensitive — no reason it needs auth at all.
  // devotions-sw.js excluded for the exact same reason as manifest.webmanifest above:
  // navigator.serviceWorker.register() can't follow a redirect either — a service worker
  // script fetch behind a 302-to-/login fails registration outright (confirmed live,
  // "The script resource is behind a redirect, which is disallowed."), and the script's
  // content (generic cache-the-shell logic) isn't sensitive enough to need auth anyway.
  // Everything else still gets the login redirect.
  matcher: ["/((?!api/auth|api/preclass-brief|manifest.webmanifest|devotions-sw.js|_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|chi-rho.png|rca-logo.png|login).*)"],
};
