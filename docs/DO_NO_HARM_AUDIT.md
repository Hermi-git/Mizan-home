# Do No Harm — Audit Report (#16)

**Audited:** 2026-12-05 (sprint day, pre-freeze) · **Scope:** full codebase static audit + in-browser verification.

This is the evidence record behind [DO_NO_HARM_CHECKLIST.md](./DO_NO_HARM_CHECKLIST.md). It maps every
privacy/safety invariant to where it is enforced in code and how it was verified. Re-run before each submission.

## Summary

| Area | Status | Evidence |
|---|---|---|
| Zero device trace (no storage APIs) | ✅ PASS | `npm run audit:privacy` green; grep of `src/` finds no `localStorage`/`sessionStorage`/`cookie`/`indexedDB` usage (only an INVARIANT comment). |
| No URL / history trace | ✅ PASS | View switching is in-memory (`AppStateContext`), never router/history. No `pushState`/`replaceState`/`router.push` in `src/`. |
| Quick Exit leaves no Back trace | ✅ PASS | `QuickExitButton.tsx:22` uses `window.location.replace(NEUTRAL_SITE)` (not `assign`). |
| Data minimization (client → server) | ✅ PASS | `Chatbot.tsx:33` sends only `{ message, lang, risk_tier }`. Quiz answers never fetch — scored 100% on-device (`DangerQuiz` has no network call). |
| PII never reaches LLM / logs | ✅ PASS | `route.ts:82` runs `scrubPII()` before retrieval/LLM; aggressive regex strips email + Ethiopian/generic phone numbers. |
| Server logs are anonymous | ✅ PASS | `logEvent()` logs only `{ event, lang, risk_tier }` (`route.ts:49`). Client key used for rate-limiting is never logged (`route.ts:13`). |
| Crisis escalation before AI | ✅ PASS | `route.ts:64` deterministic `detectCrisis()` runs before any retrieval/LLM; returns the 7711/991/EWLA card with `crisis:true`, no model latency. Verified in browser. |
| AI cannot invent law/numbers/services | ✅ PASS | `llm.ts` system prompt forbids inventing; answers constrained to retrieved KB chunks; `stop_reason === "refusal"` and any error → KB fallback (never a hard block). |
| No fabricated referral data | ✅ PASS | `services.ts` One-Stop Centres carry NO phone numbers and are `[Sample]`-tagged; each routes through the verified 7711 helpline. |
| Service worker never persists sensitive data | ✅ PASS | `public/sw.js`: GET + same-origin only; `/api/*` never cached; POST/cross-origin pass through. |
| Secret hygiene | ✅ PASS | `.env*` git-ignored; no `.env` tracked; no live key in `git diff`. |
| Multilingual safety | ✅ PASS | am full; om/ti fall back to am for safety-critical text (deliberately NOT machine-inventing uncertain translations — see #13). |

## Verified in browser (in-app preview, Amharic)
- Crisis phrase → instant crisis card with working `tel:` buttons, no AI call.
- Referral: consent copy, 3 helplines, region filter → sample centres routing to 7711, interactive `*771*2#` USSD menu.
- Language switch am↔en across all modules.

## Findings / residual risk
1. **`containsPII()` uses `.test()` on `/g` regexes (stateful).** `src/lib/safety/piiScrubber.ts:25`. Not in the request path (unused by `route.ts`), so no live impact. Fix if telemetry flags are wired up later: drop `/g` or reset `lastIndex`.
2. **`[Sample]` centre data must be replaced before any real launch.** Tracked in #07/#16. The app is safe as a prototype because sample entries are visibly flagged and never expose an unverified phone number.
3. **No synthetic user dataset ships**, so the blueprint's `"data_type":"SYNTHETIC"` tag has nothing to attach to; the `[Sample]` convention covers the only placeholder (service) data. Checklist item updated to reflect this.

## Human sign-off still required (cannot be automated)
- [ ] Specialist review of crisis keyword lists (am/om/ti/en) — `crisisGate.ts`.
- [ ] Specialist review of quiz / chat / crisis wording for survivor-centred tone.
- [ ] Verified One-Stop Centre directory to replace `[Sample]` data.

## How to re-run
```
npm run audit:privacy   # automated no-storage/no-history guard
npm run typecheck && npm run build
```
Then walk [DO_NO_HARM_CHECKLIST.md](./DO_NO_HARM_CHECKLIST.md) on a real mobile browser before the freeze.
