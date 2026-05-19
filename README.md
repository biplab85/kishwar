# Kishwar Chowdhury — kishwar.com.au

Next.js 15 (App Router) + Tailwind CSS + TypeScript. Editorial cookbook design, palette and motifs sourced directly from `2.jpeg`.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

WAMP can still serve the standalone hero mockup at `index.html` (`localhost/sklentr/kishwar/`), but the Next.js app runs on its own dev server at port 3000.

## What's built so far

- ✅ Home page (`app/page.tsx`) — 8 sections matching `public/kishwar-website-content.html` §2
- ⏳ Other 9 pages — see `task.md`

## Project structure

```
app/
  globals.css       Paper grain, vignette, base styles, animations
  layout.tsx        Root layout, font wiring (placeholder until woff2 arrives)
  page.tsx          Home page composition
components/
  Motifs.tsx        River, SpiceDots, RiceGrain, SunSeed, Botanical, BorderLanguage, Swoosh, Stamp
  Chrome.tsx        PageFrame, Nav, TagStrip, Footer
  Ui.tsx            Eyebrow, Button, SectionTitle
  sections/         Home page sections (Hero → Events)
public/
  fonts/            Drop licensed .woff2 files here — see public/fonts/README.md
  assets/, images/  Photography (existing)
1.jpeg, 2.jpeg      Brand moodboards (treat as canon)
index.html          Standalone hero mockup (for client screenshots only)
task.md             Project plan and remaining work
```

## Brand fonts — IMPORTANT

The three brand fonts (Editorial Serif / Human Sans / Handwritten Accent) are **licensed**, not Google Fonts. They must be supplied as `.woff2` files dropped into `public/fonts/`. See `public/fonts/README.md` for activation steps.

**Never substitute Fraunces or other free Google Fonts.** Until the real files arrive, the site falls back to Georgia + system-ui.
