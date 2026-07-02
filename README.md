# Niranjan B R — Portfolio

A senior-frontend-developer portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Design

- **Palette:** warm paper background, near-black ink text, and a single signal-green accent (`#0CCE6B`) — the same "good score" green from Lighthouse, used deliberately since Core Web Vitals work is a real, documented strength.
- **Type:** Space Grotesk for display headings, Inter for body copy, JetBrains Mono for tags, dates, and labels — reinforcing the engineering identity without leaning on a dark "terminal" cliché.
- **Signature element:** the animated circular score gauge in the hero, styled after a Lighthouse performance score, drawing in on scroll.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All copy lives in `app/components/`:

- `Hero.tsx` — name, pitch, stats, gauge
- `Experience.tsx` — role history (edit the `roles` array)
- `Skills.tsx` — skill groups (edit the `groups` array)
- `Recognition.tsx` — awards & education
- `Footer.tsx` — contact details

Design tokens (colors, fonts) live in `app/globals.css`.

## Deploy

**Vercel (recommended, made by the Next.js team):**
1. Push this project to a GitHub repo.
2. Go to https://vercel.com/new, import the repo.
3. Framework preset auto-detects as Next.js — just click Deploy.
4. Add a custom domain under Project → Settings → Domains once it's live.

**Netlify:** same flow — import the GitHub repo, it auto-detects Next.js.

## Build for production

```bash
npm run build
npm start
```
