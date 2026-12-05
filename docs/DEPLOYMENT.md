# Deployment guide (#17)

Goal: a live **HTTPS** link judges can open on a phone, before the 16:15 EAT freeze.
Target: **Vercel** (zero-config for Next.js 15). The app runs fully without any API key.

## Pre-flight (run locally first)
```powershell
npm run audit:privacy
npm run typecheck
npm run build
```
All three must pass. `build` is what Vercel runs, so a green local build means a green deploy.

## Option A — Vercel via GitHub (recommended)
1. Commit and push the repo to GitHub (your step — see note below).
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. Framework preset auto-detects **Next.js**. Leave build/output settings default.
4. (Optional) **Environment Variables** → add `LLM_API_KEY` (and `LLM_MODEL` if overriding).
   - Scope it to **Production** (and Preview if you want).
   - Skip this entirely to ship the grounded knowledge-base fallback — fully functional, no key.
5. **Deploy.** You get `https://<project>.vercel.app`.

## Option B — Vercel CLI (no GitHub needed)
```powershell
npm i -g vercel
vercel          # first run: links/creates the project, deploys a preview
vercel --prod   # promote to the production HTTPS URL
```
Add the key without committing it:
```powershell
vercel env add LLM_API_KEY production
```

## Environment variables
| Var | Required? | Default | Notes |
|---|---|---|---|
| `LLM_API_KEY` | No | _(unset)_ | Anthropic key. Unset → grounded KB fallback (crisis gate, PII scrub, grounding all still run). |
| `LLM_MODEL` | No | `claude-opus-5-5` | e.g. `claude-haiku-5-5` for cheaper/faster demo. |

**Never commit the key.** `.env*` is git-ignored; set it only in Vercel's dashboard/CLI.

## What's already configured
- **`vercel.json`** — privacy headers on every response (`Referrer-Policy: no-referrer`,
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, locked-down `Permissions-Policy`)
  and `Cache-Control: no-store` on `/api/*` so survivor-facing responses are never cached by a proxy.
- **PWA / service worker** registers in production only, so the live link works offline after first load.

## Post-deploy smoke test (on a phone, ~60s)
1. Open the HTTPS link → the **Household Budget Planner** cover shows (camouflage intact).
2. Triple-tap the piggy-bank (or "Open secure area (demo)") → PIN **0000**.
3. Ask (chat) *"he has a knife"* → instant crisis card with tappable 7711/991/EWLA.
4. **Quick Exit** → lands on a neutral page; press **Back** → Mizan does **not** return.
5. DevTools (desktop) → Application: no cookies/localStorage/sessionStorage.

## QR code for judges
After you have the URL, generate a QR offline (no need to send the URL anywhere):
- macOS/Linux: `qrencode -o mizan-qr.png "https://<project>.vercel.app"`
- Or any offline QR generator. Put it on the last pitch slide.

## Note on commits (yours to do)
Per your workflow, **all commits and the push are yours**. Suggested message when you're ready:
```
feat: referral/USSD (#12), Do No Harm audit (#16), deploy config (#17)
```
