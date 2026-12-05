# #16 Do No Harm audit

**Epic:** E — Hardening · **Labels:** `qa`, `safety`, `epic:hardening`

## Context
Operationalise the 6-minute audit as a repeatable (ideally automated) check.

## Implementation
- `docs/DO_NO_HARM_AUDIT.md` — full code-level audit report: every privacy/safety invariant mapped to where it is enforced (file:line) with pass/fail, findings, and residual risk.
- `scripts/check-privacy.mjs` + `npm run audit:privacy` — automated static guard that fails if any client code introduces `localStorage`/`sessionStorage`/`cookie`/`indexedDB`/`window.name` or `history.pushState`/`replaceState`/`location.assign`. Currently green.
- `docs/DO_NO_HARM_CHECKLIST.md` — updated with the `[Sample]`-data reconciliation and a pointer to the audit + automated guard.

## Tasks
- [x] `docs/DO_NO_HARM_CHECKLIST.md`
- [x] Automated test: no storage/history APIs used (`npm run audit:privacy`, green)
- [x] Full static audit of all invariants (storage, URL/history, logs, PII, crisis gate, AI grounding, SW, secrets)
- [x] Quick Exit confirmed trace-free (`location.replace`); in-browser flows verified
- [ ] Playwright e2e for Quick Exit Back-trace — nice-to-have, static check + manual covers it for the sprint
- [ ] Specialist sign-off on quiz/chat/crisis wording + verified centre directory — human task (#07)

## Acceptance
Automated privacy guard green; static audit documents every invariant with evidence; manual checklist passes on a real device before each submission. ✅ (human wording/data sign-off deferred to #07)
