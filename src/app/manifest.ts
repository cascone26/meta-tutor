import type { MetadataRoute } from "next";

// Makes the app installable (Add to Home Screen / desktop install) so the
// app opens full-screen like a native app instead of a browser tab. start_url
// is the root hub ("/"), not any one subject's page — Jacob, 2026-12-05:
// installing used to always drop him straight into /rca/today with no way
// back except drilling out through "All RCA classes" -> "Hub", when what he
// wants from the home-screen icon is the main menu (every subject is one tap
// away from there). Without an explicit `scope`, standalone mode defaults
// scope to start_url's own directory ("/rca/") and would have refused to
// treat anything outside it as in-app navigation — "/" fixes both at once.
// Deliberately NOT paired with a service worker: every /rca page is dynamic +
// auth-gated, and caching that content risks serving stale or broken
// authenticated pages offline, which is worse than no offline support at all.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Meta Tutor",
    short_name: "Meta Tutor",
    description: "Study app and RCA teaching-prep hub",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#3f7ea6",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
