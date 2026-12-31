# Shradha Thakur · Portfolio

Personal portfolio site: Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a fully
static site and hosted on GitHub Pages at **https://setusher.github.io**.

Single page, dark editorial layout: fixed top bar with a pill nav and a mobile menu overlay, a
right-edge section rail from 1280px up, and a canvas release pipeline in the hero.

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000  (use -- -p 3125 for another port)
```

## Checks and build

```bash
npm run lint
npm run typecheck
npm run build          # static export to ./out
npx serve out          # or: python3 -m http.server -d out 8080
```

## Deploy (GitHub Pages)

The repo is `setusher/setusher.github.io`, a user site, so it is served at the domain root and needs
no `basePath`.

Pages is set to build from **GitHub Actions**. Every push to `main` deploys: `.github/workflows/deploy.yml` lints, type-checks, builds and publishes `out/`.

`public/.nojekyll` stops GitHub Pages from ignoring the `_next/` folder.

## Editing content

All copy lives in [`src/lib/content.ts`](src/lib/content.ts): site metadata, nav, hero, tools strip,
about statement and figures, what I do, work, experience, skills, contact and footer. The copy uses
only facts from Shradha's resume; update it there rather than in components.

## Structure

```
src/app/               layout (fonts, metadata, JSON-LD), page, globals.css (tokens and motion), icon.svg
src/components/        TopBar, SectionRail, ScrollProgress, Hero, PipelineCanvas, Clock, Marquee, About,
                       WordLight, WhatIDo, Work, Diagrams, Experience, Skills, Contact, CopyEmail,
                       Footer, SplitText, CountUp, RevealObserver, Section, icons
src/lib/               content.ts (all copy), useActiveSection.ts, useInView.ts,
                       usePrefersReducedMotion.ts
```

Shared pieces used across sections: `SplitText` (word/letter split, rises letters on scroll and ripples
the email link on hover), `CountUp` (About figures), `RevealObserver` (section reveals), `ScrollProgress`
(top progress bar), `Diagrams` (self-animating SVG project diagrams).

## Notes

- **Design tokens**: `--ink` page, `--ink-2` raised, `--line` hairlines, `--paper` text, `--muted`
  secondary text, `--rasp` accent, `--teal` reserved for live/passing status. Fonts are Bricolage
  Grotesque (display), Geist (body) and Geist Mono (small data), loaded with `next/font/google`.
- **Hero pipeline**: a canvas draws six thin lanes through `build`, `test`, `signal` and `release`
  gates. Dots travel left to right; roughly one in five is blocked at `signal` (turns rasp, stops,
  shows a tick, then drops and fades), and dots that pass `release` turn teal. It renders at
  devicePixelRatio (capped at 2), pauses when the canvas is off screen or the tab is hidden, shows
  one still frame under `prefers-reduced-motion`, and brightens a gate when the pointer is near it.
- **Motion**: headings reveal with a line mask, sections fade up 16px once with a short stagger,
  the tools marquee pauses on hover, and the About statement words light from muted to paper as it
  scrolls. Everything is visible without JS (the `html.js` class gates the hidden states), and all
  movement is disabled under `prefers-reduced-motion`.
- **Mobile menu**: below 1024px the top bar shows a menu button that opens a full-screen overlay
  with large links, a focus trap, Escape to close, scroll lock and `aria-expanded`.
- **Contact**: no backend and no form. The email address is a `mailto:` link plus a "Copy email"
  button with an `aria-live` status.
- **Static export**: `next.config.ts` sets `output: "export"` and `trailingSlash: true`; the site
  works at the domain root with no base path.
