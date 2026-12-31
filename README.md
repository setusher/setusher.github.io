# Shradha Thakur · Portfolio

Personal portfolio site: Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as a fully
static site and hosted on GitHub Pages at **https://setusher.github.io**.

Single page with a guitar theme. The hero is a playable guitar: drag across the strings, pick a chord
or play the tune. Every note is synthesised in the browser (`src/lib/guitar.ts`), so there are no audio
files. A one-time screen asks about sound first; nothing plays unless the visitor says yes.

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

All copy lives in [`src/lib/content.ts`](src/lib/content.ts): site metadata, nav, hero, sound screen,
about statement and figures, what I do, work, experience, skills, contact and footer. The copy uses
only facts from Shradha's resume; update it there rather than in components.

## Structure

```
src/app/               layout (fonts, metadata, JSON-LD), page, globals.css (tokens and motion), icon.svg
src/app/sections.css   What I do, pedalboard, contact and footer styles
src/components/        one file per section, plus Gate (sound screen), GuitarCanvas, GuitarControls,
                       SoundToggle, PickCursor, BrowserTab, Logo, Shiny and shared motion helpers
src/components/animate-ui/   animated Hugeicons copied from animate-ui.com
src/components/react-bits/   ShinyText copied from reactbits.dev
src/lib/               content.ts (all copy), guitar.ts (synth, chords, tune), small hooks
```

Shared pieces used across sections: `SplitText` (word/letter split, rises letters on scroll and ripples
the email link on hover), `CountUp` (About figures), `RevealObserver` (section reveals), `ScrollProgress`
(top progress bar), `Diagrams` (self-animating SVG project diagrams).

## Notes

- **Design tokens**: `--ink` page, `--ink-2` raised, `--line` hairlines, `--paper` text, `--muted`
  secondary text, `--rasp` accent. `.field-cream` and `.field-amber` flip them for a whole section.
  Fonts are Shrikhand (display) and Hanken Grotesk (body), loaded with `next/font/google`.
- **Sound screen**: shown once per tab session, and skipped for links to a section (`/#work`). The head
  script in `layout.tsx` decides before first paint.
- **Cursor**: the pick only replaces the pointer for a mouse, and not under `prefers-reduced-motion`.
- **Motion**: everything is visible without JS (the `html.js` class gates the hidden states), and
  movement is disabled under `prefers-reduced-motion`.
- **Mobile menu**: below 1024px the top bar shows a menu button that opens a full-screen overlay
  with large links, a focus trap, Escape to close, scroll lock and `aria-expanded`.
- **Contact**: no backend. The form opens the visitor's email app with the message filled in.
- **Static export**: `next.config.ts` sets `output: "export"` and `trailingSlash: true`; the site
  works at the domain root with no base path.
