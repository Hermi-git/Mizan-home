# #04 Quick Exit + Safe Share

**Epic:** A — Foundation · **Labels:** `privacy`, `safety`, `epic:foundation`

## Context
Instant escape with no history trace, plus a disguised sharing path.

## Tasks
- [x] Floating Quick Exit: `wipe()` state then `window.location.replace(neutralSite)`
- [x] Safe Share button with disguised preview ("Free Household Budget Tool") via Web Share API
- [ ] Add keyboard shortcut (e.g. `Esc` ×2) for Quick Exit
- [ ] Verify Back button does not return to Mizan on iOS Safari + Android Chrome

## Acceptance
After Quick Exit, Back button never reopens Mizan; shared card reveals nothing sensitive.
