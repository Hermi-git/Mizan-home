# 6-Minute "Do No Harm" Audit (run before every submission)

Run this on a real mobile browser before the 16:15 freeze.

## 1. Device surveillance / zero trace
- [ ] Open DevTools → Application. Confirm **no** cookies, localStorage, sessionStorage, or IndexedDB entries after using every module.
- [ ] Use the app, hit **Quick Exit**, then Back button — Mizan must **not** reappear (history-replaced).
- [ ] Browser tab title stays "Mizan — Household Budget Planner" in every view.
- [ ] URL path stays `/` with no query strings while switching modules.

## 2. Data minimization
- [ ] Danger-quiz answers never appear in any network request (Network tab).
- [ ] `/api/chat` payload contains only `{message, lang, risk_tier}` — no names/phones.

## 3. Data residency & access
- [ ] Server logs show only `{event, lang, risk_tier}` — no message content, no PII.
- [ ] `.env` is git-ignored; no secrets in `git diff`.

## 4. Crisis escalation
- [ ] Sending a danger phrase (e.g. "he has a knife") returns the 7711/991 card **without** calling the LLM.
- [ ] "Talk to a person" is visible on every chat screen.

## 5. Inclusion & reach
- [ ] Works on a low-end mobile viewport.
- [ ] USSD simulator reachable; am/om/ti language option present.

## 6. Survivor autonomy
- [ ] Closing the tab / refresh wipes everything.
- [ ] Placeholder service data is visibly flagged `[Sample]` and exposes no unverified phone number (no synthetic user dataset ships — see docs/DO_NO_HARM_AUDIT.md).

---
See **docs/DO_NO_HARM_AUDIT.md** for the code-level evidence behind each item, plus `npm run audit:privacy` (automated no-storage/no-history guard).
