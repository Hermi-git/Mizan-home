# Demo script & pitch (#17)

For the live demo + 2-minute video + 5-minute pitch. Everything below uses **synthetic data only**.

---

## 2-minute demo video — shot list

> Record on a phone (shows real-world reach). Narrate calmly. No real survivor data.

| # | Time | On screen | Say |
|---|---|---|---|
| 1 | 0:00–0:15 | Budget Planner cover; tap around income/expense fields | "This is Mizan. To anyone who picks up the phone, it's just a household budget planner. It works — it adds up." |
| 2 | 0:15–0:30 | Triple-tap piggy-bank → PIN `0000` → safe hub | "Only someone who knows the gesture and the PIN reaches the safe space. Nothing here is written to the device." |
| 3 | 0:30–0:50 | Open **Learn** → play an animated awareness explainer | "Short, offline animated explainers — rights and safe reporting — in the user's language." |
| 4 | 0:50–1:10 | Open **Am I Safe?** → tap through → high-risk result → crisis card | "A private danger check. Scoring runs entirely on the device — the answers never leave the phone." |
| 5 | 1:10–1:30 | Open **Ask** → type "he has a knife" → instant crisis card | "Ask a legal/safety question and a guardrailed AI answers from verified Ethiopian law. But a danger phrase skips the AI entirely — a deterministic gate surfaces 7711, 991 and EWLA instantly." |
| 6 | 1:30–1:45 | Open **Get help** → region → sample centre → USSD `*771*2#` menu | "Referrals route through the verified 7711 helpline, and a USSD path reaches women with no smartphone or data." |
| 7 | 1:45–2:00 | Tap **Quick Exit** → neutral page → press **Back** (Mizan gone) | "One tap exits to a neutral page, and Back never brings Mizan back. Close the tab and everything is gone. Zero trace — by design." |

**Must-capture proof:** the Quick Exit → Back sequence (shot 7) and, if on desktop, DevTools → Application showing empty storage.

---

## Live demo path (if presenting in person)
`triple-tap piggy-bank` → PIN **0000** → Learn → Am I Safe? → Ask ("he has a knife") → Get help → **Quick Exit** → Back.
Keep PIN `0000` and the demo gesture visible on a slide so judges can try it from the QR link themselves.

---

## 5-minute pitch — mapped to the judging rubric

> Lead with safety; it carries the most weight.

1. **The problem (0:30).** GBV survivors often share a phone, or it's monitored. A safety app that *looks* like a safety app is itself a risk. Disclosure and digital traces cause real harm.

2. **Safety, Privacy & Do No Harm — 30% (1:30).** _Spend the most time here._
   - Camouflage cover + gesture + PIN; single route, in-memory view switching.
   - **Zero persistence:** no cookies/localStorage/sessionStorage/DB — enforced by an automated guard (`npm run audit:privacy`, green) and documented line-by-line in `docs/DO_NO_HARM_AUDIT.md`.
   - Quick Exit via `location.replace()` — no Back-button trace.
   - Deterministic **crisis gate runs before any AI**; PII scrubber + grounding so the model can't invent laws or leak data; graceful fallback means it never hard-fails on a survivor.
   - Server logs only `{event, lang, risk_tier}` — never message content.

3. **Innovation & functionality (1:00).** Three modules behind one camouflage: animated awareness, on-device risk check, guardrailed AI grounded in FDRE Constitution / Revised Family Code / Criminal Code / Labour Proclamation / Data Protection Proclamation — plus a USSD path for feature phones.

4. **Impact & reach / inclusion (1:00).** Multilingual (Amharic full; safe fallback for om/ti rather than inventing risky translations); offline PWA for low-bandwidth areas; USSD for no-smartphone users; free helpline (7711) as the human handoff.

5. **Feasibility & the ask (0:30).** Built on Next.js, deploys to any HTTPS host in minutes; no database to secure because there's no data. Next: specialist review of crisis wording and a verified One-Stop Centre directory (tracked, #07) before real-world launch.

---

## Honesty / Do No Harm caveats to state out loud
- Prototype. All data shown is **synthetic/sample** (`[Sample]`-tagged centres carry no real phone numbers).
- Crisis keyword lists and survivor-facing wording need **specialist sign-off** before launch.
- Not a substitute for emergency services — 7711 / 991 are the real lifelines, surfaced everywhere.
