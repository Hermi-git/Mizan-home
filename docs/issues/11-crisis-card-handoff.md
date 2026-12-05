# #11 Crisis card + human handoff

**Epic:** C — Danger check · **Labels:** `safety`, `ai`, `epic:danger`

## Context
When acute danger is detected, surface emergency contacts and a warm human handoff.

## Implementation
- `CrisisCard.tsx` — calm, survivor-centred card: title ("You deserve to be safe"), reassurance line, three big one-tap `tel:` buttons (7711 primary, 991, EWLA), and a warm "what happens next — you stay in control" handoff note. Fully i18n (am+en; om/ti fall back to am).
- Rendered in the **Chatbot** in place of the plain bubble whenever the API returns `crisis:true` (crisis gate → no LLM latency).
- Rendered inline on the **danger quiz** high-risk result (same component).

## Tasks
- [x] Crisis response returns 7711 / 991 / EWLA
- [x] Dedicated crisis card UI with one-tap `tel:` buttons
- [x] "Warm handover" copy explaining what happens next
- [x] Verified in browser: "he has a knife…" → instant crisis card with working call buttons
- [ ] Specialist review of crisis keyword lists (am/om/ti/en) — human task (#16)

## Acceptance
Danger phrase instantly shows the emergency card with working call buttons, no AI latency. ✅
