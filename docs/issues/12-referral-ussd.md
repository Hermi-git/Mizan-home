# #12 Referral directory + USSD simulator

**Epic:** D — Access · **Labels:** `feature`, `inclusion`, `epic:access`

## Context
Safe referral to real services + a feature-phone path for non-smartphone users.

## Implementation
- `services.ts` — `REGIONS` (6) + `CENTRES` (sample One-Stop Centres, am+en). **No fabricated phone numbers**: each centre routes through the free 7711 helpline to avoid misdirecting a survivor. All centre entries are `[Sample]`-tagged pending a verified directory (#07/#16).
- `ReferralDirectory.tsx` — consent-first note; verified helplines (7711/991/EWLA) as one-tap `tel:` cards; region `<select>` filtering the sample centre list, each with a "Call 7711 to be connected" button + sample disclaimer.
- `UssdSimulator` — interactive `*771*2#` menu: dial → main menu (1 talk / 2 centre / 3 rights / 0 exit) → leaf screens with back. Fully i18n via `ussd.*` strings.

## Tasks
- [x] Helpline directory with `tel:` links
- [x] Interactive `*771*2#` USSD menu (talk / nearest centre / rights / back)
- [x] Region-filtered One-Stop Centre list (sample data, routes via 7711)
- [x] Consent-based referral copy (no secondary trauma, no silent data sharing)
- [x] Verified in browser (am): region filter, 7711 connect buttons, USSD menu navigation
- [ ] Replace `[Sample]` centre data with a verified directory — human/domain task (#07/#16)

## Acceptance
All numbers dial correctly; USSD menu is navigable; sample centre data clearly flagged and routed safely through 7711. ✅ (directory verification deferred to #07/#16)
