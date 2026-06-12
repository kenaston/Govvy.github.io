# AGENTS.md

## Cursor Cloud specific instructions

Govvy is a single-service, client-side web app (no backend, database, or
external services). It is built with Vite + React 19 + TypeScript + Tailwind
CSS v4, and uses `npm` (see `package-lock.json`).

Standard commands are documented in `README.md` and `package.json` `scripts`:

- `npm run dev` — start the Vite dev server (defaults to `http://localhost:5173/`).
- `npm run lint` — ESLint.
- `npm run build` — `tsc -b` type-check followed by `vite build`.
- `npm run preview` — serve the production build.

Notes for future agents:

- Dependencies are refreshed automatically by the startup update script
  (`npm install`); you do not need to install them manually.
- There are no automated tests configured; validate changes via `npm run lint`,
  `npm run build`, and manual interaction with the dev server.
- All content is static and lives in `src/data/` (`categories.ts`,
  `resources.ts`, `counties.ts`); routing is client-side via React Router, so
  deep links rely on the SPA fallback (`public/_redirects`).
