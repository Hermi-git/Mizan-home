# #10 /api/chat guardrail pipeline

**Epic:** C — Danger check · **Labels:** `ai`, `backend`, `safety`, `epic:danger`

## Context
The two-stage safety pipeline that makes the assistant safe to ship.

## Pipeline order (route.ts)
1. Zod validation → 400 on bad input.
2. **Deterministic crisis gate** — on a danger keyword, bypass everything and return the 7711/991/EWLA card (never rate-limited, never sent to the LLM).
3. PII scrubber on the message.
4. Grounded retrieval over the vetted KB (localized bodies).
5. **LLM** (`src/lib/ai/llm.ts`, Anthropic SDK) ONLY if `LLM_API_KEY` is set **and** under the rate limit — constrained strictly to the retrieved chunks via a system prompt that forbids inventing laws/numbers/services; model refusal → fallback.
6. **Output filter** (`outputFilter.ts`) redacts phones/emails from the model's reply except the verified helplines.
7. Degrade to the deterministic KB answer on no-key / rate-limit / refusal / error — a user is never hard-blocked.

## Tasks
- [x] Zod body validation
- [x] Regex PII scrubber before any processing
- [x] Deterministic crisis gate BEFORE any LLM call
- [x] Grounded retrieval over vetted KB; localized fallback answer with no key
- [x] Optional LLM call constrained strictly to retrieved chunks (default `claude-opus-5-5`, override `LLM_MODEL`)
- [x] Best-effort in-memory rate limiter (`rateLimit.ts`) gating the LLM path; degrades, never 429s the user
- [x] Output filter strips phones/emails except verified helplines
- [x] Anonymous telemetry distinguishes `chat_answered_llm` vs `chat_answered_kb` (no content)
- [ ] For multi-instance prod: back the rate limiter with a shared store (Redis)
- [ ] Production: swap to a self-hosted/EU-or-ET-hosted model for data residency (1321/2024)

## Verified (prod server, no key → KB fallback)
- Normal (en/am): grounded KB answer + disclaimer, correct sources, `crisis:false`.
- Crisis: bypasses model, returns 7711/991/EWLA, `crisis:true`.
- Empty message: `400`.

## Acceptance
Crisis phrases bypass the LLM; non-crisis answers are grounded to KB sources; no PII in payload or logs. ✅
