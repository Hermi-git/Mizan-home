# Mizan (ሚዛን)

> Zero-trace, camouflaged GBV **prevention & awareness** web app.
> BRUH-Enat Women's Tech Innovation Hackathon 2026 · **Track 2** · "Her Safety, Our Innovation."

Mizan looks and works like an ordinary **Household Budget Planner**. Behind a PIN it hides three safety modules — animated awareness videos, an on-device "Am I Safe?" danger check, and a guardrailed AI legal/safety assistant with a deterministic crisis gate — while storing **no user data at all**.

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

The app runs fully **without** any API key (grounded knowledge-base fallback).
To try the optional LLM phrasing, copy `.env.example` → `.env.local` and set `LLM_API_KEY`.

**Demo path:** triple-tap the piggy-bank icon (or the "Open secure area (demo)" link) → PIN `0000` → explore. Hit **Quick Exit** to prove zero trace.

## Offline (PWA)
The app works offline after the first visit via a service worker (`public/sw.js`),
registered **in production only**. To test:
```bash
npm run build && npm start
```
Then in Chrome DevTools: Application → Service Workers (should be "activated"),
and Network → Offline → reload. The SW never caches `/api/*` or any non-GET request.

## Privacy invariants (do not break)
- No `localStorage` / `sessionStorage` / `cookies` / user DB — state is React-memory only.
- One route `/`; module switching is in-memory, never in the URL or history.
- Quick Exit uses `location.replace()` (no Back-button trace).
- Server logs only `{event, lang, risk_tier}`; a PII scrubber + crisis gate run before any model call.
- All demo data tagged `"data_type": "SYNTHETIC"`.

## Structure
```
src/
  app/                layout (camouflage metadata), page, api/chat (guardrail pipeline)
  components/shell/   AppShell, QuickExit, SafeShare, PinGate
  components/budget/  BudgetPlanner (camouflage cover)
  components/safe/    SafeSpace + 4 modules (videos, quiz, chat, referral)
  lib/state/          in-memory AppStateContext (the privacy backbone)
  lib/safety/         crisisGate, piiScrubber
  lib/risk/           on-device scoring
  lib/content/        vetted knowledge base
docs/                 DO_NO_HARM_CHECKLIST, issues/
IMPLEMENTATION_PLAN.md
```

See [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for the full roadmap and [docs/issues/](docs/issues/) for the step-by-step feature issues.

> **Safety note:** This is a hackathon prototype. All demonstrations use fictional/synthetic data only. No real survivor information is collected or processed.
