# #14 PWA offline

**Epic:** E — Hardening · **Labels:** `pwa`, `performance`, `epic:hardening`

## Context
Work on low-bandwidth / intermittent connections without installing an app.

## Implementation
Hand-rolled service worker (`public/sw.js`) for full control over what is cached.
- Navigations → network-first, fall back to cached camouflage shell `/`, then `/offline.html`.
- Static assets (`_next/static`, favicon, media) → cache-first. Awareness content + legal text ship inside the JS bundle, so they are cached automatically.
- Registered by `ServiceWorkerRegister.tsx` (production only — a SW in dev fights HMR).
- Camouflaged `public/offline.html` keeps the neutral "Household Budget" cover even offline.

## Privacy guard rails (in the SW)
- Same-origin **GET only**; **`/api/*` is never cached**; POST + cross-origin pass straight through.
- No per-user data exists in any GET response, so the cache only ever holds the public shell + static assets.

## Tasks
- [x] Service worker caching camouflage cover + static assets (scenarios/legal text are in-bundle)
- [x] Camouflaged offline fallback page
- [x] SW excludes `/api/*` and all non-GET — no sensitive data cached
- [x] Production-only registration; `node --check` clean; `/sw.js` served as `application/javascript`
- [ ] Add real `/public/videos/*` to the cache list IF recorded MP4s are added later

## Verify offline (in your own Chrome — the in-app browser sandbox blocks SW registration)
1. `npm run build && npm start` (SW is production-only; it will not register under `npm run dev`).
2. Open the app, then DevTools → **Application → Service Workers** → confirm "activated".
3. DevTools → **Network → Offline**, reload → the camouflage cover + Safe Space still load; the chatbot (which needs the network) fails gracefully.

## Acceptance
App loads and core content works offline after first visit; no sensitive data cached. ✅ (verify per steps above)
