# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Scope note: this repo (`portfolio/`) is its own git repo (`origin`: `github.com/raviroygit/portfolio`), unrelated to the `Evenly/` and `nextgenai-platform/` siblings described in the parent workspace `../CLAUDE.md`. Ignore that file when working here.

## What this is

A personal portfolio for Ravi Kumar Roy, **migrated from Create React App to Next.js 16 (App Router) + React 19 + TypeScript** (migration done on the `next-migration` branch). It is a single statically-prerendered page (`/`) — the move to Next.js was for SEO: the page now ships fully-rendered HTML with a real `metadata`/OpenGraph/JSON-LD payload instead of CRA's empty client shell. Intended deploy target: **Vercel**.

## Commands

- `npm run dev` — dev server at http://localhost:3000 (Turbopack)
- `npm run build` — production build (also runs `tsc` type-check; build fails on type errors)
- `npm start` — serve the production build (`PORT=NNNN npm start` to change port)
- `npm run lint` — `eslint .` (flat config; `next lint` was removed in Next 16)
- `npm test` — Vitest run (`__tests__/`); use `npx vitest` for watch mode

## Architecture

App Router, with the interactive tree isolated behind one client boundary:

- `app/layout.tsx` (**server**) — `<html>`, `next/font` Karla, global CSS imports (`bootstrap`, `@fortawesome/fontawesome-free`, `globals.css`), the SEO `metadata` + `viewport` exports, and the JSON-LD `Person` block. This is where SEO lives.
- `app/page.tsx` (**server**) → renders `app/home.tsx`.
- `app/home.tsx` (**`"use client"`**) — the whole interactive composition (was `App.js`): `react-parallax` backgrounds wrapping each section, faded in on scroll via `components/FadeIn.tsx`. Everything it imports (`components/`, `sections/`) is bundled as client code but is still server-rendered to static HTML, so section text stays SEO-visible.
- `app/robots.ts` + `app/sitemap.ts` — generated `/robots.txt` and `/sitemap.xml`.
- `components/` — chrome/widgets (Navbar, Carousel, ScrollDown, TitleMessage, Timer, Footer, ProjectsTimeline, FadeIn).
- `sections/` — content (About, Skills, Experience, ContactForm).
- `lib/registry.tsx` — styled-components SSR registry (`useServerInsertedHTML`) + `ThemeProvider` (`theme.textColor`). Pairs with `compiler.styledComponents: true` in `next.config.ts`. `styled.d.ts` augments the `DefaultTheme` type.
- Images live in `public/img/**`. Raster section images (profile, experience logo) use `next/image` via static import (`@/public/...`); SVG skill icons and the full-bleed carousel slides are plain `<img>`/react-bootstrap `Image` referencing `/img/...` string paths.

## Migration gotchas to remember (don't reintroduce)

- **`react-tilt` v1** is a named export (`import { Tilt }`) and needs a full `options` object — it no longer merges partials.
- **Bootstrap 5 / react-bootstrap 2** removed `Jumbotron` (→ `div.p-5.mb-4.rounded-3`), `CardDeck` (→ `Row`/`Col` grid), and changed the Accordion API to `Accordion.Item`/`Header`/`Body`. Bootstrap 5 also renamed `mr-*`/`ml-*` → `me-*`/`ms-*`.
- **`react-reveal` is dead** — animations use `framer-motion` via `components/FadeIn.tsx`.
- **`@merc/react-timeline`** ships no types and is unmaintained (React-16 peer); it's typed by `types/merc-react-timeline.d.ts` and installed under a React-19 `overrides` block in `package.json` (which also forces `@types/react`/`@types/react-dom`). If it ever breaks at runtime under React 19, replace it.
- **Static image imports**: Turbopack rejects `.jfif`; raster imports must be a known extension (the experience logo was renamed `.jfif`→`.jpg`).
- `next.config.ts` sets `turbopack.root` to this dir because the parent workspace has its own lockfile.

## Security note

A private SSH key (`key`/`key.pub`) was previously committed at the repo root. It has been removed from the working tree and added to `.gitignore`, but **it is still in git history** — the key should be rotated.
