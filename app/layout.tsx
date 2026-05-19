import type { Metadata } from 'next';
import './globals.css';

// ============================================================
// FONTS  —  Editorial Serif / Human Sans / Handwritten Accent
// ------------------------------------------------------------
// The three brand fonts are LICENSED, not Google Fonts. They must
// be supplied by Kishwar / her design team as .woff2 files dropped
// into public/fonts/. Until then the stack falls back to Georgia +
// system-ui (see tailwind.config.ts). NEVER substitute Fraunces or
// other free look-alikes — see memory/feedback_fonts.md.
//
// Once the files arrive, uncomment the block below and add the
// `.variable` classes to <html className=...>.
// ============================================================
//
// import localFont from 'next/font/local';
//
// const editorialSerif = localFont({
//   src: [
//     { path: '../public/fonts/editorial-serif-regular.woff2', weight: '400', style: 'normal' },
//     { path: '../public/fonts/editorial-serif-italic.woff2',  weight: '400', style: 'italic' },
//     { path: '../public/fonts/editorial-serif-medium.woff2',  weight: '500', style: 'normal' },
//   ],
//   variable: '--font-display',
//   display: 'swap',
// });
//
// const humanSans = localFont({
//   src: [
//     { path: '../public/fonts/human-sans-regular.woff2',  weight: '400', style: 'normal' },
//     { path: '../public/fonts/human-sans-medium.woff2',   weight: '500', style: 'normal' },
//     { path: '../public/fonts/human-sans-semibold.woff2', weight: '600', style: 'normal' },
//   ],
//   variable: '--font-body',
//   display: 'swap',
// });
//
// const handwrittenAccent = localFont({
//   src: '../public/fonts/handwritten-accent.woff2',
//   variable: '--font-hand',
//   display: 'swap',
// });

export const metadata: Metadata = {
  title: 'Kishwar Chowdhury — A Table of Many Homes',
  description:
    'Bangladeshi-Australian chef, author, and speaker. Preserving Bengali heritage through food — one recipe, one story, one plate at a time.',
  openGraph: {
    title: 'Kishwar Chowdhury — A Table of Many Homes',
    description:
      'Bangladeshi-Australian chef, author, and speaker. Smoke Rice Water — out 23 June 2026 with Hardie Grant.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" /* className={`${editorialSerif.variable} ${humanSans.variable} ${handwrittenAccent.variable}`} */>
      <body className="paper-grain bg-warm-cream text-aubergine">{children}</body>
    </html>
  );
}
