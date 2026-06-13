# Govvy

**Discover the government help you've already paid for.**

Govvy is a thoughtfully designed directory of the programs, benefits, and
services available to **Florida taxpayers** — from free relay phones and food
assistance to homebuyer help, property-tax exemptions, and county health
departments. Everything is organized so residents can actually find and use
what's available to them.

## What it does

- **Browse by need.** Every service is sorted into clear categories such as
  **Saving Money**, Food & Nutrition, Health, Disability Services, Housing,
  Seniors, Veterans, and more. Cost-cutting programs (food assistance, home
  buying, utility discounts, tax breaks) are grouped under **Saving Money**, and
  many services appear in multiple relevant categories.
- **Search in plain language.** Look up "free phone", "food", or "home buying"
  and get ranked, relevant results.
- **Go local.** All **67 Florida counties** are covered. Pick yours to find the
  local health department, property appraiser (homestead exemption), tax
  collector, clerk of court, and supervisor of elections.
- **Act at the source.** Listings explain what each program does, who qualifies,
  and whether it's free, then link straight to the official state, county, or
  state-affiliated website.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for build/dev
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/) for client-side routing

## Project structure

```
src/
  data/         # categories, statewide resources, and the 67-county registry
  components/   # Navbar, Footer, cards, icon set, badges
  pages/        # Home, Explore, Categories, County pages, About
  lib/          # search + ranking helpers
```

The content lives in `src/data/`:

- `categories.ts` — the service categories
- `resources.ts` — curated statewide programs with official links
- `counties.ts` — all 67 counties and a generator for local offices

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # lint
```

## Tip / support QR

A small "Support Govvy" tip QR appears in the site footer and on the About page
(see `src/components/TipJar.tsx`). The repo ships with a placeholder image at
`public/tip-qr.svg`. To use your own QR code:

1. Drop your QR image into `public/` (e.g. `public/tip-qr.png`).
2. Point `TIP_QR_SRC` in `src/components/TipJar.tsx` at it, or simply overwrite
   `public/tip-qr.svg` with your own file.

## Disclaimer

Govvy is an independent resource directory and is **not** a government agency.
Program details and eligibility are set by the responsible agencies and can
change — always confirm on the official site, and never pay a fee to apply for a
free program. In an emergency, call **911**.
