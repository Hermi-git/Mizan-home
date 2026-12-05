# #05 PIN gate

**Epic:** A — Foundation · **Labels:** `safety`, `epic:foundation`

## Context
A lightweight in-memory gate (not real auth) with plausible deniability.

## Tasks
- [x] 4-digit PIN input; correct PIN unlocks safe space in memory
- [x] Wrong PIN fails closed to the budget cover
- [ ] Optional decoy PIN that opens a harmless second budget view
- [ ] Auto-lock after inactivity timer

## Acceptance
Wrong PIN reveals nothing; PIN is never persisted anywhere.
