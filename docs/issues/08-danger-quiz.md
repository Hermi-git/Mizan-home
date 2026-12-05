# #08 Tap Q&A danger score

**Epic:** C — Danger check · **Labels:** `safety`, `privacy`, `epic:danger`

## Context
5-question tap quiz with on-device weighted scoring; answers never leave the browser.

## Tasks
- [x] `scoring.ts` weighted function → low/escalating/high
- [x] `DangerQuiz.tsx` tap UI + result cards routing to referral
- [ ] GBV specialist validates questions & weights
- [ ] Confirm (Network tab) that no answer is ever sent to the server

## Acceptance
Scoring is correct and fully client-side; high tier routes to help options.
