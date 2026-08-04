# AGENTS.md

## Cursor Cloud specific instructions

This branch contains the **CRT VHS Player** — a client-only single-page app built with
Vite 8 + React 19 + TypeScript, styled with Tailwind CSS 4 and animated with Framer Motion.
There is no backend, database, or auth; everything runs in the browser and video/image
assets are served statically from `public/`.

Standard commands live in `package.json` and `README.md`; use them directly:

- `npm run dev` — Vite dev server, defaults to `http://localhost:5173`.
- `npm run build` — type-checks (`tsc -b`) then produces a production build in `dist/`.
- `npm run preview` — serve the built `dist/` locally.
- `npm run lint` — runs `oxlint` (config in `.oxlintrc.json`). Note the linter is **oxlint**, not ESLint.

Non-obvious notes:

- The repository's default branch (`main`) is essentially empty (README only). The actual
  application lives on the `cursor/crt-vhs-player-35fa` branch, which is what this work is
  based on. Run/setup commands only make sense when a `package.json` is present.
- Package manager is **npm** (there is a `package-lock.json`); prefer `npm ci` for a clean,
  lockfile-exact install.
- App behavior: the first tape in `src/data/tapes.ts` auto-plays on load; clicking another
  tape triggers a fly-in animation + screen static, then plays that tape's video. Videos are
  `muted` + `autoplay` + `loop`, so playback works without user gesture.
- To verify functionality headlessly, Google Chrome is available at
  `/usr/bin/google-chrome-stable`; drive it with puppeteer-core using
  `--autoplay-policy=no-user-gesture-required` so `<video>` elements report `paused: false`.
