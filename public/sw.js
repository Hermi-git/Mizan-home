/*
 * Mizan service worker — offline support for low-bandwidth areas (issue #14).
 *
 * PRIVACY RULES (do not relax):
 *  - Only same-origin GET requests are ever cached.
 *  - /api/* is NEVER cached (survivor-sensitive responses must not persist).
 *  - POST and cross-origin requests are ignored (pass through to network).
 *  - The app stores no per-user data in any GET response, so the cache only ever
 *    holds the public camouflage shell + static assets (awareness content and
 *    legal text ship inside the JS bundle, so they are cached automatically).
 */

const CACHE = "mizan-v1";
const PRECACHE = ["/", "/offline.html", "/manifest.webmanifest", "/favicon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Guard rails: same-origin GET only; never the API.
  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  // Navigations → network-first, fall back to cached camouflage shell, then the
  // neutral offline page. Keeps the single-route SPA usable offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/", copy));
          return res;
        })
        .catch(() =>
          caches.match("/").then((r) => r || caches.match("/offline.html")),
        ),
    );
    return;
  }

  // Static assets (_next/static, favicon, media) → cache-first, then network.
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request)
          .then((res) => {
            if (res && res.status === 200 && res.type === "basic") {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(request, copy));
            }
            return res;
          })
          .catch(() => cached),
    ),
  );
});
