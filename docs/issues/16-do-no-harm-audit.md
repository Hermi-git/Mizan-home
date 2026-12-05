# #16 Do No Harm audit

**Epic:** E — Hardening · **Labels:** `qa`, `safety`, `epic:hardening`

## Context
Operationalise the 6-minute audit as a repeatable (ideally automated) check.

## Tasks
- [x] `docs/DO_NO_HARM_CHECKLIST.md`
- [ ] Automated test: no storage APIs used (grep/AST or Playwright storage assertion)
- [ ] Playwright: Quick Exit leaves no Back-button trace
- [ ] Specialist sign-off on quiz/chat/crisis wording

## Acceptance
Checklist passes on a real device before each submission; automated checks green.
