# #15 Anonymous telemetry

**Epic:** E — Hardening · **Labels:** `privacy`, `backend`, `epic:hardening`

## Context
Count usage without ever recording content or PII.

## Tasks
- [x] `/api/chat` logs only `{event, lang, risk_tier}`
- [ ] Central `logEvent` helper reused by all routes
- [ ] Disable framework request-body/crash-telemetry capture
- [ ] Automated test: assert logs contain no digits-that-look-like-phones / names

## Acceptance
No log line ever contains message content or identifiers.
