# #10 /api/chat guardrail pipeline

**Epic:** C — Danger check · **Labels:** `ai`, `backend`, `safety`, `epic:danger`

## Context
The two-stage safety pipeline that makes the assistant safe to ship.

## Tasks
- [x] Zod body validation
- [x] Regex PII scrubber before any processing
- [x] Deterministic crisis gate BEFORE any LLM call
- [x] Grounded retrieval over vetted KB; fallback answer with no key
- [ ] Optional LLM call constrained strictly to retrieved chunks (prompt: never invent laws/numbers)
- [ ] Rate limiting + output filter (strip names/phones from responses)

## Acceptance
Crisis phrases bypass the LLM; non-crisis answers cite only KB sources; no PII in payload or logs.
