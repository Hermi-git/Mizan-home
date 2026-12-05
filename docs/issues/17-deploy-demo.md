# #17 Deploy + demo

**Epic:** E — Hardening · **Labels:** `deploy`, `pitch`, `epic:hardening`

## Context
Live HTTPS link for judges + demo/pitch assets before the 16:15 freeze.

## Implementation (prepped — deploy itself is the user's step)
- `vercel.json` — privacy headers on every response (`Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, locked `Permissions-Policy`) + `Cache-Control: no-store` on `/api/*`.
- `docs/DEPLOYMENT.md` — Vercel (GitHub or CLI) steps, env-var table, pre-flight gate, post-deploy phone smoke test, QR-code instructions.
- `docs/DEMO_SCRIPT.md` — 2-minute demo shot list (incl. Quick Exit zero-trace proof) + 5-minute pitch mapped to the rubric (safety-first) + honesty caveats.
- README updated with a Deploy & demo section; privacy-invariant line reconciled.
- Deploy gate verified green: `npm run audit:privacy`, `npm run typecheck`, `npm run build`.

## Tasks
- [x] Deploy config (`vercel.json`) + step-by-step deploy guide with env-as-secret
- [x] QR-code instructions (offline, once the URL exists)
- [x] 2-minute demo script including Quick Exit zero-trace proof
- [x] 5-minute pitch mapped to the judging rubric
- [ ] **User:** commit + push, deploy to Vercel, record the video, generate the QR, build the deck from `DEMO_SCRIPT.md`

## Acceptance
Deploy is a green `npm run build` away; demo script + pitch + privacy headers ready. Judges can open the live link on their phones once the user deploys. ✅ (prep complete; deploy/record/push are the user's steps)
