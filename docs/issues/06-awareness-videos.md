# #06 Awareness videos (Module 1)

**Epic:** B — Content · **Labels:** `content`, `media`, `epic:content`

## Context
Two short 2D animated explainers, the core of the Track 2 prevention goal.

## Approach
Shipped as **in-browser animated explainers** (motion-graphic scenes + synced
captions) instead of MP4s: tiny, offline, nothing downloaded to the device —
a better fit for zero-trace than video files. Native `<video>` + subtitle tracks
remain supported by setting `videoSrc` on an explainer.

## Tasks
- [x] Video 1 "Recognizing hidden violence" (emotional/economic/online) — animated, Amharic + English captions
- [x] Video 2 "Your rights & safe reporting" — grounded in cited laws (Const. 34/35, Family Code 2000, Criminal Code 2004, Proc. 1156/2019)
- [x] In-browser player: auto-advance, play/pause, scrub, progress, caption-language toggle, reduced-motion support
- [x] Optional spoken narration (Web Speech API, degrades silently)
- [x] Content externalised to `src/lib/content/awarenessContent.ts`; scripts in `docs/content/video-scripts.md`
- [x] Wired into `AwarenessVideos.tsx`; native `<video>`/`<track>` path retained
- [ ] om/ti captions with native speakers (tracked in #13)
- [ ] Domain lead to verify Amharic wording + citations (#07/#16)
- [ ] (Optional) record real 2D clips and set `videoSrc`

## Acceptance
Both explainers play on mobile at low bandwidth; captions available; nothing cached to disk by default. ✅ (animated-explainer path)
