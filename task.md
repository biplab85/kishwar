# Kishwar Chowdhury Website — Rebuild Task Plan

**Project:** Rebuild kishwar.com.au (current rebuild at kishwars.vercel.app was rejected — "very busy, no Australian vibe").
**Client:** Kishwar Chowdhury (Bangladeshi-Australian chef, MasterChef AU S13 finalist).
**Hard deadline driver:** Cookbook *Smoke Rice Water* publishes **23 June 2026** with Hardie Grant. Site needs to support pre-order + launch events.
**Spec source (treat as canon):** `1.jpeg`, `2.jpeg` (moodboards) and `public/kishwar-website-content.html` (full 10-page copy).
**Stack:** Next.js (App Router) + Tailwind CSS, deployed to Vercel.

---

## Locked design system

These values are confirmed by the client and identified from `2.jpeg`. Use them everywhere — never invent new colors or fonts.

### Fonts (3 fonts, labelled on the moodboard — load via `next/font/local`)

The three fonts on `2.jpeg` are licensed display faces, **not** Google Fonts. Refer to them by role; do **not** substitute Fraunces, Manrope, Caveat, or any other free look-alike.

| Role (from moodboard) | Identified typeface | Source | Used for |
|---|---|---|---|
| **Editorial Serif** | Canela (Commercial Type) — best match. Recoleta is a cheaper licensed alternative. | Paid license — to be supplied by Kishwar / her design team as `.woff2` | Headlines, display, italic highlights, page numbers, "Nº I" markers |
| **Human Sans** | Söhne (Klim Type Foundry) — best match. GT America is a paid alternative. | Paid license — to be supplied as `.woff2` | Body copy, navigation, eyebrows, captions, UI |
| **Handwritten Accent** | Custom signature script (looks hand-lettered by Kishwar's designer) | Custom SVG asset or `.woff2` — to be supplied | Saffron-only. Taglines, signatures ("made to be shared") — **never body copy** |

**Until real font files arrive, do not ship to production.** If Rishad needs a working preview before the licensed files exist, ask which placeholder he wants — never silently substitute a free font.

### Color palette (9 named colors)

| Name | Hex | Tailwind token | Role |
|---|---|---|---|
| Aubergine | `#3A1E2F` | `aubergine` | Primary ink / text / dark UI |
| Pomegranate | `#B22230` | `pomegranate` | Primary accent / italic highlights |
| Chilli | `#DD4A22` | `chilli` | Secondary warm accent |
| Cobalt | `#1E3A77` | `cobalt` | Cool accent / arch frames / cookbook covers |
| Fig Green | `#5E6B35` | `fig` | Botanical accent |
| Pistachio | `#B5C68C` | `pistachio` | Soft botanical accent |
| Saffron | `#E5A23A` | `saffron` | Handwritten accent / sun motif / highlights |
| Dusty Rose | `#D89BA5` | `dusty-rose` | Soft accent / fabric tones |
| Warm Cream | `#F2E6C9` | `warm-cream` | **Page background (~70% of every page)** |

**Hard rule:** Cream is the page. Aubergine is the ink. Per section, at most **one** accent color on top of those two. Multiple accents at once = client's "busy" complaint coming back.

### Motif system (build once as React SVG components, reuse everywhere)

`<River />`, `<RiceGrain />`, `<SpiceDots />`, `<ArchFrame />`, `<Botanical />`, `<SunSeed />`, `<BorderLanguage />` — all named on the moodboard. The hero in `index.html` already has reference SVGs for `SpiceDots`, `River`, `ArchFrame`, `SunSeed`, `Botanical` — port from there.

---

## Phase 0 — Get client sign-off on direction (DO THIS FIRST)

The client is anxious and cannot answer questions. Goal: get *one* visual approved before building anything else.

- [ ] Open `index.html` in browser, take 1 clean screenshot of the hero
- [ ] Send her **only** that screenshot + one sentence: *"I rebuilt the hero using your exact colour palette names and motifs from the moodboard. Can you react to this before I do the rest?"*
- [ ] Wait for her reaction. Do **not** show her more screens.
- [ ] If approved → proceed to Phase 1
- [ ] If she pushes back → note the *specific* word she uses (too dark / too red / fonts wrong / etc.) — that one word is the new brief

---

## Phase 1 — Wire the locked design system into Next.js

The current rebuild at `kishwars.vercel.app` is already Next.js. Decide whether to fix it in place or scaffold fresh — see "Tech notes" at the bottom.

### 1.1 — Fonts via `next/font/local`

Obtain the three licensed `.woff2` files from Kishwar / her design team and drop them into `public/fonts/`. Then in `app/layout.tsx`:

```ts
import localFont from 'next/font/local';

// Editorial Serif — display
const editorialSerif = localFont({
  src: [
    { path: '../public/fonts/editorial-serif-regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/editorial-serif-italic.woff2',  weight: '400', style: 'italic' },
    { path: '../public/fonts/editorial-serif-medium.woff2',  weight: '500', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
});

// Human Sans — body
const humanSans = localFont({
  src: [
    { path: '../public/fonts/human-sans-regular.woff2',  weight: '400', style: 'normal' },
    { path: '../public/fonts/human-sans-medium.woff2',   weight: '500', style: 'normal' },
    { path: '../public/fonts/human-sans-semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
});

// Handwritten Accent
const handwrittenAccent = localFont({
  src: '../public/fonts/handwritten-accent.woff2',
  variable: '--font-hand',
  display: 'swap',
});
```

Apply all three `.variable` classes on `<html>` so the CSS variables are global. Self-hosting via `next/font/local` eliminates network requests + FOUT and keeps the licensed files inside the project.

- [ ] Receive `.woff2` files for the three brand fonts from Kishwar (BLOCKING — see Decisions section)
- [ ] Drop into `public/fonts/`
- [ ] Wire `next/font/local` for all three
- [ ] Verify no `fonts.googleapis.com` `<link>` tags or `@import` rules remain anywhere in the project — the rejected rebuild likely added them
- [ ] Confirm licensing covers the deployment domain `kishwar.com.au` (web-license seat counts vary by foundry)

### 1.2 — Tailwind config

In `tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      aubergine:   { DEFAULT: '#3A1E2F', deep: '#261321' },
      pomegranate: { DEFAULT: '#B22230', ink:  '#8A1623' },
      chilli:      '#DD4A22',
      cobalt:      { DEFAULT: '#1E3A77', deep: '#132456' },
      fig:         '#5E6B35',
      pistachio:   '#B5C68C',
      saffron:     { DEFAULT: '#E5A23A', ink:  '#B47B1F' },
      'dusty-rose':'#D89BA5',
      'warm-cream':{ DEFAULT: '#F2E6C9', deep: '#E8DBB9' },
    },
    fontFamily: {
      display: ['var(--font-display)', 'Georgia', 'serif'],         // Editorial Serif
      sans:    ['var(--font-body)',    'system-ui', 'sans-serif'],  // Human Sans
      hand:    ['var(--font-hand)',    'cursive'],                  // Handwritten Accent
    },
  },
},
```

- [ ] Apply this config and DELETE the old palette (the rejected rebuild has its own theme — replace it wholesale)
- [ ] Set `bg-warm-cream text-aubergine font-sans` as the default on `<body>` in `app/layout.tsx`
- [ ] Add the paper-grain noise overlay from `index.html` (the SVG-filter `body::before`) as a top-level component or in `globals.css`

### 1.3 — Motif components

Build once, reuse everywhere. Suggested location: `components/motifs/`.

- [ ] `<River />` — wavy line divider (port from `index.html` `.river` SVG)
- [ ] `<RiceGrain />` — neutral dot cluster (`#5E6B35` or `#B5C68C`)
- [ ] `<SpiceDots />` — red dot cluster (port from `index.html` `.seeds` SVG)
- [ ] `<ArchFrame children />` — wraps any content in the cobalt arch with cream double-border (port from `index.html` `.arch`)
- [ ] `<Botanical variant="fig" | "pomegranate" | "leaf" />` — line-art botanicals
- [ ] `<SunSeed />` — saffron circle motif
- [ ] `<BorderLanguage />` — ornamental section border
- [ ] `<Stamp label icon price />` — the rotated postage-stamp accent
- [ ] `<Swoosh />` — handwritten saffron underline (animated stroke-dasharray)
- [ ] All take `className` + `aria-hidden` props

### 1.4 — Shared layout primitives

- [ ] `<PageFrame />` — the hairline-bordered "printed page" wrapper used on every page
- [ ] `<PageNumber />` — top-right "Nº 01 — 26" cookbook marker
- [ ] `<Signature />` — bottom-left "Naarm · Melbourne · Australia"
- [ ] `<Nav />` — Kc monogram + 6 primary links + "Vol. I Spring '26" issue marker
- [ ] `<TagStrip />` — scrolling aubergine band with the 8 brand values
- [ ] `<Eyebrow numeral?, label />` — Roman-numeral section eyebrow
- [ ] `<Headline />` — Fraunces variable-axis headline wrapper with word-stagger reveal
- [ ] `<Button variant="primary" | "ghost" />` — the two CTA styles from `index.html`

---

## Phase 2 — Asset audit and rename

The asset folder is messy. Clean it up before building so the rest goes fast.

- [ ] Pick the **hero rotation set** from `public/assets/fade/` (15 photos). Probably 3–5 strongest.
- [ ] Rename `Kishwar.jpg`, `masterchef-1.jpg`, `cook.jpg`, `hero-portrait.jpg`, `masterchef-still.jpg` to descriptive names (e.g. `portrait-saffron-wall.jpg` for the masterchef-1 shot — that one is perfectly on-brand)
- [ ] Recipe category covers in `public/images/recipes/` look good — only `tea-and-coffe.jpg` feels off-brand (too pastel/European). Flag for replacement.
- [ ] `public/images/gallery/manifest.json` is **outdated** — filenames in manifest don't match actual files in the folder. Either regenerate the manifest from the real filenames, or rename the files to match the manifest's `gallery-NN-tag.jpg` convention.
- [ ] Press screenshots (`press-bdnews24.png`, `press-dailystar.png`, `press-network10.png`) are wide screenshots — crop/redesign as press-quote cards rather than embedding raw screenshots
- [ ] Remove or move out of source control: `my-default-browser-screenshot.png` (15 MB), `map.png` (a Google Maps screenshot of *Poland* — not relevant, wrong asset)

---

## Phase 3 — Page builds (in priority order)

Each page = one task. Use the copy from `public/kishwar-website-content.html`. Apply the same hero template / motif system from `index.html`.

### P3.1 — Home `/` (rebuild from `index.html`)
- [ ] Port `index.html` hero into the Next.js codebase
- [ ] Add: Intro block · Featured cookbook block · Latest recipes grid · Social-proof logo strip · Newsletter signup · Instagram embed · Upcoming events teaser
- [ ] Each section uses one accent color max — never more than two visible at once

### P3.2 — Cookbook `/book/` (HIGHEST priority after Home — drives June launch)
- [ ] Hero: book cover + "Pre-order Signed Copy" primary CTA
- [ ] Synopsis · Story behind the name · Sample recipes · Author note · Book details table · Pre-order options · Press quotes (placeholder) · Newsletter signup
- [ ] Pre-order CTA → email-capture form at minimum until commerce is set up

### P3.3 — About / My Story `/about/`
- [ ] Hero portrait (use the `masterchef-1.jpg` saffron-wall shot — most on-brand)
- [ ] Heritage narrative · MasterChef story · Family · What I Do · Credentials grid (8 rows) · Press-kit headshot download
- [ ] First-person voice — keep copy verbatim from the content brief

### P3.4 — Recipes `/recipes/` + 20 launch recipe pages
- [ ] Category grid: 8 categories with cover photos already in `/images/recipes/`
- [ ] Recipe-page template per the content brief: Jump-to-recipe / Hero / Stats bar / Story / Ingredients / Steps / Tips / FAQ / Related / Comments
- [ ] Schema.org Recipe markup for SEO (this is the organic traffic driver)
- [ ] Launch with all 20 priority recipes (list in `kishwar-website-content.html` §6)

### P3.5 — Collaborations `/collaborations/`
- [ ] Hero · Partner logo strip · 6 service cards · Audience reach (stat cards: 120K IG / 334K FB / 2.3K X) · Partner portfolio table · Launch partnerships block · Speaking topics · Testimonials placeholder · Inquiry form

### P3.6 — Events `/events/`
- [ ] Upcoming events · Cookbook launch section · Past events gallery · Newsletter tie-in

### P3.7 — Press `/press/`
- [ ] Logo strip · Media appearances list · Downloadable press kit (PDF — needs assembly) · Short bio + long bio · Press contact

### P3.8 — Blog `/blog/` (can launch with 3 posts)
- [ ] Pillar grid (6 pillars) · Post template · Launch posts: Panta Bhat / Panch Phoron / Writing Smoke Rice Water

### P3.9 — Newsletter `/newsletter/`
- [ ] Hero · Lead magnet (5 Bengali Heritage Recipes PDF — needs creating) · "What You Will Get" · Form · Welcome sequence is an email automation, not a page task

### P3.10 — Contact `/contact/`
- [ ] Form (6 inquiry types) · Direct contact · Social links · FAQ (5 questions, copy verbatim from brief)

---

## Phase 4 — Pre-launch

- [ ] Set up `hello@kishwar.com.au` routing (high-priority flag for Brand Partnership + Speaking inquiries)
- [ ] Newsletter platform decision (Mailchimp / Beehiiv / ConvertKit) — needs client input
- [ ] Generate "5 Bengali Heritage Recipes" PDF lead magnet
- [ ] Assemble downloadable press kit PDF
- [ ] Privacy policy + Terms pages
- [ ] OpenGraph + Twitter cards using `masterchef-1.jpg` as default share image
- [ ] Google Search Console + sitemap
- [ ] Schema markup on recipes (Recipe), about page (Person), book page (Book)
- [ ] Performance: image lazy-load, AVIF/WebP conversion (gallery folder is ~30 MB of JPEGs)
- [ ] Lighthouse pass: >90 on all four scores
- [ ] Mobile QA — most cookbook visitors will be on phone

---

## Decisions blocked on client (queue for next time she's reachable)

Palette is **locked** from the moodboard. Fonts are **locked by role** but the actual files are blocking — see top item:

- [ ] **BLOCKING — get the three brand font files** (`.woff2`) for Editorial Serif, Human Sans, Handwritten Accent + the web license. No production deploy without these. Confirm the licensed domain matches `kishwar.com.au`.
- [ ] Approve the hex values for the 9 named palette colors (mine are approximations — close enough, but worth a sanity check)
- [ ] Which 3–5 hero rotation photos from `assets/fade/`
- [ ] Domain switch plan: rebuild on staging URL → DNS cut-over date
- [ ] Newsletter platform (Mailchimp / Beehiiv / ConvertKit)
- [ ] Confirm pre-order retailer links: Booktopia, Amazon AU, Dymocks, Readings, Hardie Grant
- [ ] Confirm 6 primary nav items: Recipes · About · Collaborations · Book · Blog · Contact (matches content brief)
- [ ] Testimonial collection — needs 2–3 quotes from past brand partners
- [ ] Press quotes for the Book page — needs publisher endorsements
- [ ] Pre-order commerce: signed-copy direct sales (Stripe / Shopify) or email-capture-only until June?

---

## Tech notes

- Project root is `E:\wampserver\www\sklentr\kishwar\` — WAMP serves it at `localhost/sklentr/kishwar/`
- Current rebuild target is Next.js (App Router) + Tailwind, deployed to Vercel (`kishwars.vercel.app`)
- The `index.html` in the root is a **standalone hero mockup** for the client screenshot. It currently uses Fraunces/Manrope/Caveat as placeholders — **flag for replacement** once the real Editorial Serif / Human Sans / Handwritten Accent files are licensed. Do not port this exact font stack into the Next.js build.
- Memory of project context lives at `C:\Users\ASUS\.claude\projects\E--wampserver-www-sklentr-kishwar\memory\`
- Decide before Phase 1: **fix the existing rebuild in place** vs **scaffold a fresh Next.js app**. Recommend fresh scaffold if the rejected rebuild has the wrong palette baked into Tailwind config — cheaper than ripping it out.
