# WhatDoISay / NeDiyim

Screenshot a confusing message (WhatsApp, email, official letter) or paste text — get a plain-language explanation and three ready-to-send replies tailored to who sent it. English and Turkish. Installable PWA with mobile Share Target support.

## Run

```bash
npm install
npm run dev   # http://localhost:3005 — PWA/share target off in dev
npm run build && npm start   # production + service worker + share target
```

Without an API key the app runs in **demo mode** (canned output, banner shown).

## Real analysis

Copy `.env.example` to `.env` and set one key:

- `GROQ_API_KEY` — Groq (llama-3.3-70b + vision for screenshots)
- `GEMINI_API_KEY` — Google AI Studio (gemini-2.0-flash)
- `OPENAI_API_KEY` — fallback (gpt-4o-mini)

## UX highlights

- **Screenshot-first** — upload hero; paste is secondary
- **Relationship optional** — “Skip — auto-detect” infers sender from the message
- **Dynamic reply tones** — crush → flirty/witty; boss → professional; legal mode → formal/careful
- **Legal / official letter mode** — stronger disclaimers; not legal advice
- **PWA Share Target** — on mobile, share a screenshot from Photos/WhatsApp → NeDiyim (requires installed PWA + production build)
- **Privacy** — processed once, not stored

## Structure

- `pages/index.tsx` — landing
- `pages/app.tsx` — main tool
- `pages/api/analyze.ts` — LLM analysis
- `pages/api/share-target.ts` — PWA share handler (multipart → sessionStorage → `/app`)
- `lib/prompts.ts`, `lib/llm.ts`, `lib/relationship-tones.ts`, `lib/schema.ts`, `lib/ui-strings.ts`
- `public/manifest.json` — PWA + `share_target`

## Not in v1 (deliberate)

- Payments / accounts / rate limiting
- Message history (nothing is stored — privacy is the selling point)
