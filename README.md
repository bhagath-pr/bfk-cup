# BFK Cup

A simple, responsive React + Vite website for the **BFK Cup** amateur football tournament—featuring tournament info, fixtures & results, group standings, and match-day glimpses with a photo lightbox.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Content

All sample tournament details live in one place:

- **Details, fixtures, standings, info, and gallery captions:** `src/data/tournament.js`
- **Photos:** Replace the images in `public/images/`:
  - `hero-match.jpg`
  - `glimpse-action.jpg`
  - `glimpse-huddle.jpg`
  - `glimpse-crowd.jpg`
  - `glimpse-trophy.jpg`

## Deploying to Vercel

This repo includes a `vercel.json` configured for Vite.

### Option 1: Git Integration (Recommended)
1. Push your commits to `github.com/bhagath-pr/bfk-cup`.
2. Go to [vercel.com/new](https://vercel.com/new) and import the `bfk-cup` repository.
3. Vercel will auto-detect **Vite** (`npm run build` → `dist`)—click **Deploy**.
4. Every future push to `main` deploys automatically.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```
