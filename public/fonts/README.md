# Brand fonts — drop your .woff2 files here

The three brand fonts from moodboard `2.jpeg` are licensed faces, not Google Fonts. They must be supplied by Kishwar's design team and placed in **this folder**.

Expected filenames (referenced from `app/layout.tsx`):

| Role | Expected file(s) |
|---|---|
| Editorial Serif | `editorial-serif-regular.woff2`, `editorial-serif-italic.woff2`, `editorial-serif-medium.woff2` |
| Human Sans | `human-sans-regular.woff2`, `human-sans-medium.woff2`, `human-sans-semibold.woff2` |
| Handwritten Accent | `handwritten-accent.woff2` |

If the files arrive with different names, rename them to match the list above OR update the `src` paths in `app/layout.tsx`.

## Activation

1. Drop the `.woff2` files into this folder.
2. Open `app/layout.tsx`.
3. Uncomment the `localFont` import block at the top.
4. Add the three `.variable` class names to `<html className=...>`.
5. Run `npm run dev` — Tailwind's `font-display`, `font-sans`, and `font-hand` classes will pick up the new fonts automatically (they reference `--font-display`, `--font-body`, `--font-hand`).

## Until the files arrive

The site falls back to **Georgia** (display) + **system-ui** (body). This is intentional — never substitute Fraunces or other free Google Fonts as a stand-in. See `memory/feedback_fonts.md`.

## License check before deploying

Most paid foundries (Commercial Type for Canela, Klim for Söhne) license fonts per domain and per page-view bracket. Before the production `kishwar.com.au` deploy:

- Confirm the license covers `kishwar.com.au` (and any preview/staging subdomains)
- Confirm the page-view tier is high enough for projected post-launch traffic
- Keep license PDFs in `licenses/` (gitignored — never commit them)
