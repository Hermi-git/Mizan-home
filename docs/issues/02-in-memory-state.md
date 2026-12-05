# #02 In-memory app state + view switcher

**Epic:** A — Foundation · **Labels:** `privacy`, `epic:foundation`

## Context
The privacy backbone: all state in React memory, switching views without touching the URL.

## Tasks
- [x] `AppStateContext` with `view`, `lang`, `unlocked`, `riskResult`, `messages`, `wipe()`
- [x] `AppShell` renders one view from state (no Next routing for sensitive views)
- [ ] Add an ESLint rule / test asserting no `localStorage`/`sessionStorage`/`cookie` usage

## Acceptance
Switching modules never changes `location.pathname`; refresh resets to budget cover.
