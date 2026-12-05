# Mizan (ሚዛን) — Implementation Plan

**Event:** BRUH-Enat Women's Tech Innovation Hackathon 2026
**Track:** Track 2 — Preventing GBV & Raising Awareness
**Theme:** "Her Safety, Our Innovation: Building Safer Futures"
**Code freeze:** Sat Dec 5, 2026 · 16:15 EAT

---

## 1. One-line concept

A **zero-trace, camouflaged web app** — presenting as an everyday *Household Budget & Family Wellness* site — that hides three safety modules behind a PIN: short **animated awareness videos**, an **"Am I Safe?" tap-based danger check**, and a **guardrailed AI legal/safety assistant** with a deterministic crisis gate. No user data is ever stored.

This directly targets Track 2 (prevention + awareness) and is engineered to maximise the **30% Safety, Privacy & Do No Harm** judging weight.

---

## 2. Architecture at a glance

```
Browser (single URL, in-memory state only)
│
├─ Camouflage Shell  ───────────────────────────────┐
│   / = "Mizan — Household Budget Planner"           │  URL, <title>, favicon never change
│   working expense calculator (also flags           │  → defeats browser-history / shoulder-surfing
│   financial-control patterns)                       │
│                                                     │
├─ PIN gate → in-memory view switch → Safe Space ────┤  no route change, no query string
│                                                     │
│   Module 1  Awareness videos (am + om/ti subs)      │
│   Module 2  Tap Q&A danger score (100% on-device)   │
│             + guardrailed AI chatbot                 │
│   Module 3  Referral directory + USSD simulator      │
│                                                     │
├─ Quick Exit  →  history.replace() to neutral site  ─┘  no Back-button trace
│
└─ POST /api/chat  (the ONLY network call for sensitive text)
     1. Zod schema validation
     2. Regex PII scrubber (strip phones / names)
     3. Deterministic crisis gate (am/om/ti/en keywords) → bypass LLM, return 7711/991 card
     4. Grounded RAG over vetted local JSON (Ethiopian law + helplines)
     5. LLM call (optional) constrained to retrieved chunks; falls back to KB answer if no key
     • logs ONLY {event, lang, risk_tier} — never content
```

### Privacy invariants (non-negotiable, enforced in code + QA)
- **Zero persistence:** no `localStorage`, `sessionStorage`, `cookies`, or user DB. All state lives in React memory and dies on tab close / refresh / Quick Exit.
- **Zero URL leakage:** one route `/`; all module switching is in-memory state. No `?q=` params. Page title + favicon fixed as the budget tool.
- **History-replacing exit:** Quick Exit uses `window.location.replace()` so Mizan never sits in the Back stack.
- **Synthetic data only:** every demo persona/scenario is tagged `"data_type": "SYNTHETIC"`.
- **No PII to the LLM:** scrubber + crisis gate run before any model call; production target = Ethiopia-hosted/self-hosted model (Proclamation No. 1321/2024 data residency).

---

## 3. Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router, TypeScript) |
| Styling | Tailwind CSS + Lucide icons |
| State | React Context, in-memory only (`useState`/`useReducer`) |
| API / guardrails | Next.js Route Handler + Zod |
| Knowledge base | Local vetted JSON (laws, procedures, helplines) |
| AI | Pluggable LLM via env key; grounded-KB fallback when no key |
| Offline / PWA | Service worker + static caching (Epic E) |
| Hosting (demo) | Vercel HTTPS + QR code |

---

## 4. Roadmap — Epics → Issues (build step by step)

> Each issue below maps 1:1 to a file in `docs/issues/`. Create them on GitHub in order; they are sized to be shippable within the sprint and to avoid merge conflicts between the 4 roles.

### Epic A — Foundation & Privacy Shell  *(Role 1: Frontend & Privacy)*
- **#1 Project scaffold** — Next.js + TS + Tailwind, `.gitignore` (incl. `.env`), base layout with fixed camouflage `<title>`/favicon, PWA manifest stub.
- **#2 In-memory app state + view switcher** — `AppStateContext` (zero storage), `view` enum (`budget | locked | videos | quiz | chat | referral`), single-URL switching.
- **#3 Household Budget camouflage page** — working monthly expense calculator; silently detects financial-control signals (e.g. "partner controls all income").
- **#4 Quick Exit + Safe Share** — floating Quick Exit (`location.replace` to neutral page, wipes memory); "Share Budget Tool" disguised preview card for Telegram/WhatsApp/SMS.
- **#5 PIN gate** — subtle header badge → 4-digit PIN (demo unlock button) → in-memory switch to Safe Space.

### Epic B — Awareness Content (Module 1)  *(Role 3: UI/UX & Media)*
- **#6 Video player + two awareness videos** — 30–60s 2D clips, Amharic narration, om/ti subtitles, <3MB each; caption fallback.
- **#7 Vetted content pack** — Amharic/English copy + legal citations (FDRE Const. Art. 34/35, Revised Family Code 2000, Criminal Code 2004, Labour Proc. 1156/2019) as structured JSON.

### Epic C — Danger Check (Module 2)  *(Role 2: Backend/AI + Role 1 for UI)*
- **#8 Tap Q&A danger score** — 5 icon/button questions (isolation, money control, phone surveillance, threats); pure-TS weighted scoring → Low / Escalating / High, computed on-device.
- **#9 Chatbot UI** — minimal message view, no local history, "Talk to a person" button always visible.
- **#10 `/api/chat` guardrail pipeline** — Zod + PII scrubber + deterministic crisis gate + grounded RAG over `knowledgeBase.json` + optional LLM; returns `{answer, risk_tier, crisis}`.
- **#11 Crisis card + human handoff** — on crisis flag, bypass AI and surface 7711 / 991 / EWLA (+251 11 550 8394) / nearest One-Stop Centre with one-tap call.

### Epic D — Safe Access & Referral (Module 3)  *(Role 2 + Role 4)*
- **#12 Referral directory + USSD simulator** — verified helpline/One-Stop list with `tel:` links; interactive `*771*2#` feature-phone simulator panel.
- **#13 Multilingual + audio** — am/om/ti strings, pre-recorded mp3 + Web Speech API fallback for low-literacy users.

### Epic E — Hardening, PWA & QA  *(Role 4: Domain/QA)*
- **#14 PWA offline** — service worker caching camouflage cover, scenarios, legal guides for low bandwidth.
- **#15 Anonymous telemetry** — server logs only `{event, lang, risk_tier}`; verify no content/PII in logs.
- **#16 "Do No Harm" audit** — automated checks: zero storage, no history trace, crisis override works, synthetic-data tags present. (See `docs/DO_NO_HARM_CHECKLIST.md`.)
- **#17 Deploy + demo** — Vercel HTTPS, QR code, 2-min demo video, 5-min pitch deck.

---

## 5. Sprint schedule (Dec 5, 11:00 – 16:15)

| Window | Focus |
|---|---|
| 11:00–12:30 | Lock repo (`.env` ignored). Issues #1–#5 (shell, exit, PIN) + #7 content JSON + video scripts |
| 12:30–14:30 | Embed videos (#6); wire #8 danger score, #10 crisis gate + RAG, #12 USSD simulator |
| 14:30–15:30 | Integrate on Vercel (#17); mobile test incl. Back-button/history (#16) |
| 15:30–16:15 | Final Do No Harm audit, record demo, submit before 16:15 freeze |

**Role ownership:** 1 Frontend/Privacy · 2 Backend/AI · 3 UI/UX/Media · 4 Domain/QA — working in parallel on separate epics to avoid conflicts.

---

## 6. Judging-rubric mapping

| Criterion (weight) | How Mizan scores |
|---|---|
| Safety, Privacy & Do No Harm (30%) | Zero-trace RAM-only, camouflage, history-replacing exit, crisis gate, PII scrubber, synthetic-only data, 1321/2024 alignment |
| Impact & Relevance (25%) | Attacks 58% silence + 55/39% normalization gap with accessible awareness + safe reporting pathways |
| Feasibility & Inclusion (25%) | PWA (no install), offline cache, USSD simulator, am/om/ti, low-bandwidth |
| Innovation & Technical Execution (20%) | Deterministic crisis gate before LLM, grounded RAG, in-memory architecture |

---

## 7. Definition of Done (per issue)
1. Feature works on mobile viewport. 2. No new `localStorage`/`cookie`/`sessionStorage` usage. 3. No PII in logs or URLs. 4. Synthetic data tagged. 5. Quick Exit still wipes state. 6. Builds clean (`npm run build`).
