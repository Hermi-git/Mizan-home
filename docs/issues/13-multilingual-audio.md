# #13 Multilingual + audio

**Epic:** D — Access · **Labels:** `inclusion`, `i18n`, `epic:access`

## Context
am/om/ti support with audio for low-literacy users.

## Implementation
- Typed dictionary `src/lib/i18n/strings.ts` (source of truth `en`) + `useT()` hook.
- Fallback chain: requested → am → en (so untranslated om/ti shows Amharic, not blank).
- `LanguageSwitcher` (compact dropdown + pill variants) wired to `AppState.lang` (in-memory only).
- **Safety stance:** am + en complete; om/ti cover UI chrome only — crisis/legal/result copy intentionally falls back to Amharic rather than risk a wrong translation in a GBV context. Native-speaker completion of om/ti is still required.

## Tasks
- [x] All UI strings extracted into i18n dictionary (am/om/ti/en)
- [x] Language switcher wired to `AppState.lang`
- [x] Quiz prompts localized (via `promptKey` → i18n)
- [x] KB bodies localized (Amharic added) + `/api/chat` answers/crisis/disclaimer localized
- [x] Verified in browser: live switch am⇄en⇄om with correct Amharic fallback
- [ ] Native-speaker completion + review of om/ti (full coverage)
- [ ] Pre-recorded mp3 narration (media task; Web Speech API fallback already in the video player)

## Acceptance
Switching language updates all copy instantly; untranslated strings fall back safely. ✅
Audio: Web Speech narration present in the explainer player; pre-recorded mp3s remain a media follow-up.
