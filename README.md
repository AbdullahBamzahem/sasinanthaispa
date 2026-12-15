# Sasinan Thai Massage & Spa — Concept Redesign

Unofficial redesign concept for **Sasinan Thai Massage & Spa** — Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075, Brisbane.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Framer Motion.

> **Concept mode:** this preview is intentionally unindexed (`noindex, nofollow`, `robots.txt` disallow `/`, and `X-Robots-Tag` header) and displays an unofficial concept badge. Before an official launch, update `src/app/layout.tsx` (`robots`), `src/app/robots.ts` and `next.config.ts` headers.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

## Configuration

All approved business details are configured in `src/lib/env.ts` with defaults matching the venue, and can be overridden in `.env.local` (see `.env.example`):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL — drives sitemap, OG and JSON-LD |
| `NEXT_PUBLIC_BUSINESS_*` | Name, address, coordinates, phone, email and Facebook |
| `NEXT_PUBLIC_FRESHA_URL` | External Fresha booking link used by all Book Now buttons |
| `NEXT_PUBLIC_HOURS_MON_SAT` / `NEXT_PUBLIC_HOURS_SUN` | Opening hours for schema and display |

## Booking

All booking buttons open Fresha directly:
`https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`

There is no internal booking system. `/book` is a quick redirect page to Fresha with a phone fallback.

## Content & assets

- `src/data/services.ts` — 25 treatments and packages with AUD pricing and duration variants.
- `public/images/` — real Sasinan Thai Spa photography, the golden tree emblem (`sasinan-tree.png`) and local assets only. No stock image hosts are configured.

## Scripts

```bash
npm run dev        # local dev
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```
