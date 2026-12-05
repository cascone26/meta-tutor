// Service worker scoped ONLY to /devotions/ (registered with scope: "/devotions/"
// in devotions/layout.tsx) — deliberately narrower than the whole-app manifest.ts
// decision to skip a service worker entirely, because RCA/Praxis/etc. pages are
// genuinely dynamic + auth-personalized, while Devotions pages are static
// client components (novena/chaplet/feast text is bundled JS, not server-rendered
// per-user data) — caching the shell here can't serve stale personalized content,
// only the same static text every visitor already gets.
const CACHE_NAME = "devotions-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k.startsWith("devotions-")).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;

  // Only handle Devotions pages and the static chunks they depend on — never
  // intercept /api/*, auth routes, or any other subject's pages.
  const isDevotionsPage = url.pathname === "/devotions" || url.pathname.startsWith("/devotions/");
  const isStaticAsset = url.pathname.startsWith("/_next/static/");
  if (!isDevotionsPage && !isStaticAsset) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        const response = await fetch(event.request);
        if (response.ok) cache.put(event.request, response.clone());
        return response;
      } catch {
        const cached = await cache.match(event.request);
        return cached || Response.error();
      }
    })
  );
});
