// ============================================================
// V2  —  /v2  —  "Quiet Australia"
//
// Reason: client called v1 "busy, no Australian vibe".
// This page keeps the same offer (chef · author · cookbook ·
// recipes · newsletter) but redesigns it as a calm modern-
// Australian editorial spread:
//
//   - paperbark cream base (no risograph grain)
//   - fig-green as the dominant accent, pomegranate as one
//     warm punctuation, NEVER both loud at once
//   - generous whitespace, single ornament per section
//   - magazine spreads, full-bleed photography
//   - no stamps, no swooshes, no rotated polaroids
//
// V1 stays at /. This page is self-contained — it does not
// share components with v1 so the visual language is fully
// independent.
// ============================================================
import Image from 'next/image';
import Link from 'next/link';
import { StickyHeader } from './StickyHeader';

export const metadata = {
  title: 'Kishwar Chowdhury — Quiet, modern, Australian.',
  description:
    'A Bengali table, written from Australia. Chef, author and speaker Kishwar Chowdhury — recipes, the cookbook, and a letter home.',
};

// Lift v2 above the body-level paper-grain (z=99/100 in globals.css)
// and paint our own paperbark background. The whole page sits in this
// stacking context so v1's noise overlay never bleeds through.
const PAPERBARK = '#F6EFDD';
const INK       = '#2B1A26';
const EUCALYPT  = '#5E6B35';
const OCHRE     = '#C28628';
const POMEGRANATE = '#A62333';
const TURMERIC  = '#B47B1F'; // raw turmeric — used for the hero headline swoosh
const RULE      = 'rgba(43, 26, 38, 0.18)';

export default function V2HomePage() {
  return (
    <main
      className="relative z-[200] isolate min-h-screen"
      style={{ background: PAPERBARK, color: INK }}
    >
      <StickyHeader />
      <Hero />
      <Bio />
      <Cookbook />
      <Recipes />
      <Gallery />
      <Newsletter />
      <Footer />
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// HERO  —  big quiet headline, one full-bleed portrait,
// a single eucalypt underline. No stamps, no swooshes.
// ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="v2-hero" className="relative w-full overflow-hidden">
      {/* FULL-WIDTH modern-Australian wash —
         eucalypt top-right, pomegranate bottom-left, paperbark base.
         Spans the entire viewport, not constrained by the max-width. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: [
            'radial-gradient(50% 60% at 92% 8%, rgba(94, 107, 53, 0.22), transparent 70%)',
            'radial-gradient(45% 55% at 4% 92%, rgba(166, 35, 51, 0.12), transparent 72%)',
            'radial-gradient(70% 55% at 50% 35%, rgba(194, 134, 40, 0.08), transparent 80%)',
            'linear-gradient(180deg, #F6EFDD 0%, #EFE3C5 100%)',
          ].join(', '),
        }}
      />
      {/* Edge hairlines — top + bottom — to feel like a printed band */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px"
        style={{ background: `${EUCALYPT}33` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px"
        style={{ background: `${RULE}` }}
      />

      <div className="mx-auto max-w-[1480px] px-8 pt-16 pb-20 md:px-16 md:pt-24 md:pb-28">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-20">
        {/* Left — text */}
        <div>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(3.4rem, 10vw, 9.5rem)',
              fontWeight: 380,
              lineHeight: 0.92,
              letterSpacing: '-0.035em',
              color: INK,
            }}
          >
            Kishwar
            <br />
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ fontStyle: 'italic' }}>Chowdhury</span>
              {/* one quiet eucalypt underline — the only ornament */}
              <svg
                aria-hidden
                viewBox="0 0 600 18"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  left: '-1.5%',
                  right: '-1.5%',
                  bottom: '-0.18em',
                  width: '103%',
                  height: '0.22em',
                  opacity: 0.85,
                }}
              >
                <path
                  d="M2 12 C 110 2, 230 18, 340 8 S 560 4, 598 10"
                  fill="none"
                  stroke={TURMERIC}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            className="mt-10 max-w-xl font-sans"
            style={{
              fontSize: 'clamp(1.05rem, 1.15vw, 1.18rem)',
              lineHeight: 1.6,
              color: INK,
              opacity: 0.82,
            }}
          >
            A Bengali table, written from Australia.
          </p>
        </div>

        {/* Right — portrait masked into an organic pebble shape.
            Coastal-Australia silhouette, asymmetric border-radius.
            A smaller secondary blob behind it, fig-green tint, peeks
            through for a quieter layered composition. */}
        <figure className="relative">
          {/* Secondary tonal pebble — sits behind the portrait, fig-green wash */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              top: '-3%',
              left: '-6%',
              width: '38%',
              aspectRatio: '1 / 1',
              borderRadius: '62% 38% 47% 53% / 41% 60% 40% 59%',
              background: `${EUCALYPT}26`,
              filter: 'blur(0.5px)',
            }}
          />
          {/* Tertiary tiny dot — pomegranate, bottom-right */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              bottom: '-2%',
              right: '-4%',
              width: '14%',
              aspectRatio: '1 / 1',
              borderRadius: '50%',
              background: `${POMEGRANATE}26`,
            }}
          />

          {/* Main portrait — organic pebble mask */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: '4 / 5',
              borderRadius: '63% 37% 56% 44% / 49% 60% 40% 51%',
              boxShadow: `0 32px 70px -28px rgba(43,26,38,0.40)`,
              isolation: 'isolate',
            }}
          >
            <Image
              src="/images/hero-portrait.jpg"
              alt="Kishwar Chowdhury in a Melbourne courtyard"
              fill
              priority
              sizes="(min-width: 768px) 38vw, 90vw"
              className="object-cover"
            />
            {/* faint inner hairline that hugs the pebble */}
            <span
              aria-hidden
              className="pointer-events-none absolute"
              style={{
                inset: 10,
                borderRadius: '63% 37% 56% 44% / 49% 60% 40% 51%',
                border: `1px solid rgba(246, 239, 221, 0.5)`,
              }}
            />
          </div>
        </figure>
      </div>
      </div>

      {/* thin baseline rule — outside the gradient band */}
      <div className="mx-auto max-w-[1480px] px-8 md:px-16">
        <hr
          className="mt-0"
          style={{ border: 'none', borderTop: `1px solid ${RULE}` }}
        />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// BIO  —  single confident column, one quiet portrait,
// generous leading. No stats table, no pull-quote glyph.
// ─────────────────────────────────────────────────────────────
function Bio() {
  return (
    <section className="mx-auto max-w-[1480px] px-8 py-28 md:px-16 md:py-40">
      <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-[1fr_1.35fr] md:gap-24">
        {/* Left — portrait, masked into a leaf-pebble shape.
            Mirrors the hero pebble so the two shapes feel like a pair
            without being identical. */}
        <figure className="relative">
          {/* tonal turmeric pebble behind the portrait */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              top: '4%',
              right: '-6%',
              width: '36%',
              aspectRatio: '1 / 1',
              borderRadius: '48% 52% 38% 62% / 56% 44% 56% 44%',
              background: `${TURMERIC}1f`,
            }}
          />
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: '4 / 5',
              // mirrored from hero pebble — different rhythm, same family
              borderRadius: '42% 58% 35% 65% / 52% 48% 56% 44%',
              boxShadow: `0 28px 60px -28px rgba(43,26,38,0.35)`,
              isolation: 'isolate',
            }}
          >
            <Image
              src="/assets/Kishwar.jpg"
              alt="Kishwar Chowdhury portrait"
              fill
              sizes="(min-width: 768px) 32vw, 90vw"
              className="object-cover"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute"
              style={{
                inset: 10,
                borderRadius: '42% 58% 35% 65% / 52% 48% 56% 44%',
                border: `1px solid rgba(246, 239, 221, 0.5)`,
              }}
            />
          </div>
        </figure>

        {/* Right — text, reduced to a single focused paragraph */}
        <div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
              fontWeight: 380,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: INK,
            }}
          >
            A culinary voice rooted in{' '}
            <span style={{ fontStyle: 'italic', color: EUCALYPT }}>
              Bengali heritage,
            </span>{' '}
            shaped by a Melbourne kitchen.
          </h2>

          <p
            className="mt-8 max-w-xl font-sans"
            style={{ fontSize: '1.05rem', lineHeight: 1.7, color: INK, opacity: 0.85 }}
          >
            Chef, author and speaker. MasterChef Australia finalist. Her debut
            cookbook,{' '}
            <em style={{ color: POMEGRANATE }}>Smoke Rice Water</em>, publishes
            June 2026 with Hardie Grant.
          </p>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 font-sans uppercase no-underline"
            style={{
              color: INK,
              fontSize: '0.7rem',
              letterSpacing: '0.32em',
              borderBottom: `1px solid ${INK}`,
              paddingBottom: 4,
            }}
          >
            Read the longer story <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// COOKBOOK  —  a single magazine spread.
// Big book photograph left, calm right column with one warm
// pomegranate accent. No rotation, no stamps.
// ─────────────────────────────────────────────────────────────
function Cookbook() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#EFE7D2' }} // half-shade darker paperbark to set the spread apart
    >
      {/* keyframes for the three on-theme motifs — defined inline so
          the page stays self-contained and the animation is smooth */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes v2-smoke-rise {
            0%   { transform: translateY(6px) scaleY(0.96); opacity: 0.35; }
            50%  { transform: translateY(-6px) scaleY(1.02); opacity: 0.7; }
            100% { transform: translateY(6px) scaleY(0.96); opacity: 0.35; }
          }
          @keyframes v2-smoke-rise-slow {
            0%   { transform: translateY(8px); opacity: 0.25; }
            50%  { transform: translateY(-8px); opacity: 0.6; }
            100% { transform: translateY(8px); opacity: 0.25; }
          }
          @keyframes v2-rice-drift {
            0%, 100% { transform: rotate(0deg) translateY(0); }
            50%      { transform: rotate(6deg)  translateY(-4px); }
          }
          @keyframes v2-rice-drift-2 {
            0%, 100% { transform: rotate(0deg) translateY(0); }
            50%      { transform: rotate(-5deg) translateY(3px); }
          }
          .v2-smoke-a  { animation: v2-smoke-rise        4.5s ease-in-out infinite; transform-origin: bottom center; }
          .v2-smoke-b  { animation: v2-smoke-rise-slow   6s   ease-in-out infinite; animation-delay: -1.2s; transform-origin: bottom center; }
          .v2-smoke-c  { animation: v2-smoke-rise        5.2s ease-in-out infinite; animation-delay: -2.4s; transform-origin: bottom center; }
          .v2-rice-a   { animation: v2-rice-drift        7s   ease-in-out infinite; transform-origin: center; }
          .v2-rice-b   { animation: v2-rice-drift-2      9s   ease-in-out infinite; animation-delay: -2s;   transform-origin: center; }
          @media (prefers-reduced-motion: reduce) {
            .v2-smoke-a, .v2-smoke-b, .v2-smoke-c,
            .v2-rice-a, .v2-rice-b { animation: none !important; }
          }
        `,
        }}
      />

      {/* SMOKE — three curling wisps, top-right of the section */}
      <svg
        aria-hidden
        className="pointer-events-none absolute"
        viewBox="0 0 80 110"
        fill="none"
        style={{ top: 36, right: 48, width: 80, height: 110, opacity: 0.85 }}
      >
        <path
          className="v2-smoke-a"
          d="M14 108 C 22 88, 6 70, 14 50 S 6 22, 18 4"
          stroke={TURMERIC}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          className="v2-smoke-b"
          d="M40 108 C 50 86, 30 66, 42 46 S 32 18, 46 2"
          stroke={TURMERIC}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          className="v2-smoke-c"
          d="M68 108 C 76 88, 60 70, 70 50 S 60 22, 72 6"
          stroke={TURMERIC}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* RICE — two clusters of rice-grain ellipses, bottom-left */}
      <svg
        aria-hidden
        className="pointer-events-none absolute"
        viewBox="0 0 120 90"
        style={{ bottom: 56, left: 40, width: 120, height: 90 }}
      >
        <g className="v2-rice-a" fill={TURMERIC} opacity="0.75">
          <ellipse cx="14" cy="20" rx="6" ry="2" transform="rotate(20 14 20)" />
          <ellipse cx="34" cy="14" rx="6" ry="2" transform="rotate(-15 34 14)" />
          <ellipse cx="22" cy="38" rx="6" ry="2" transform="rotate(45 22 38)" />
          <ellipse cx="46" cy="32" rx="6" ry="2" transform="rotate(-30 46 32)" />
        </g>
        <g className="v2-rice-b" fill={TURMERIC} opacity="0.6" transform="translate(50 35)">
          <ellipse cx="20" cy="20" rx="6" ry="2" transform="rotate(10 20 20)" />
          <ellipse cx="40" cy="14" rx="6" ry="2" transform="rotate(-25 40 14)" />
          <ellipse cx="32" cy="38" rx="6" ry="2" transform="rotate(60 32 38)" />
        </g>
      </svg>

      <div className="mx-auto max-w-[1480px] px-8 py-28 md:px-16 md:py-40">
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-[1.1fr_1fr] md:gap-24">
          {/* Book photo — premium museum-mat frame.
              Paperbark mat with an outer hairline, a thin ink hairline
              hugging the cover, and four small turmeric "gilt-corner"
              brackets. No mask — the cover reads straight. */}
          <figure className="relative">
            <div
              className="relative mx-auto"
              style={{
                maxWidth: '32rem',
                padding: '20px',
                background: PAPERBARK,
                border: `1px solid ${RULE}`,
                boxShadow: [
                  '0 1px 0 rgba(43,26,38,0.04)',
                  '0 32px 70px -28px rgba(43,26,38,0.42)',
                ].join(', '),
              }}
            >
              {/* faint inner mat rule, set in from the outer border */}
              <div
                aria-hidden
                className="pointer-events-none absolute"
                style={{
                  inset: 10,
                  border: `1px solid ${TURMERIC}33`,
                }}
              />

              {/* The book cover, with a thin ink hairline + inset paper-edge */}
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: '3 / 4',
                  border: `1px solid rgba(43,26,38,0.32)`,
                  boxShadow: 'inset 0 0 0 4px rgba(43,26,38,0.04)',
                  isolation: 'isolate',
                }}
              >
                <Image
                  src="/assets/book.jpg"
                  alt="Smoke Rice Water — Kishwar Chowdhury's debut cookbook"
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>

              {/* Four small turmeric corner brackets — quiet gilt-corner */}
              {[
                { top: -1, left: -1, bt: true, bl: true },
                { top: -1, right: -1, bt: true, br: true },
                { bottom: -1, left: -1, bb: true, bl: true },
                { bottom: -1, right: -1, bb: true, br: true },
              ].map((c, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="pointer-events-none absolute"
                  style={{
                    width: 22,
                    height: 22,
                    top: c.top,
                    left: c.left,
                    right: c.right,
                    bottom: c.bottom,
                    borderTop:    c.bt ? `2px solid ${TURMERIC}` : 'none',
                    borderBottom: c.bb ? `2px solid ${TURMERIC}` : 'none',
                    borderLeft:   c.bl ? `2px solid ${TURMERIC}` : 'none',
                    borderRight:  c.br ? `2px solid ${TURMERIC}` : 'none',
                  }}
                />
              ))}
            </div>
          </figure>

          {/* Text — reduced to title, one-line tagline, single CTA */}
          <div className="relative">
            {/* Gilt chapter rule — sits to the left of the headline */}
            <span
              aria-hidden
              className="pointer-events-none absolute hidden md:block"
              style={{
                left: -22,
                top: '5%',
                height: '78%',
                width: 2,
                background: `linear-gradient(180deg, ${TURMERIC}, ${TURMERIC}80 80%, transparent)`,
              }}
            />

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                fontWeight: 380,
                lineHeight: 1,
                letterSpacing: '-0.025em',
                color: INK,
              }}
            >
              Smoke
              <br />
              {/* Foil-stamped middle word — turmeric outline stroke, italic */}
              <span
                style={{
                  fontStyle: 'italic',
                  color: 'transparent',
                  // browser-prefixed text stroke
                  WebkitTextStroke: `1.5px ${TURMERIC}`,
                  // tiny offset highlight to give the stroke a printed feel
                  textShadow: `0.5px 0.5px 0 rgba(43,26,38,0.04)`,
                  letterSpacing: '-0.02em',
                }}
              >
                Rice
              </span>
              <br />
              Water.
              {/* Hairline serif full-stop accent — small turmeric square */}
              <span
                aria-hidden
                className="ml-2 inline-block align-baseline"
                style={{
                  width: '0.18em',
                  height: '0.18em',
                  background: TURMERIC,
                  transform: 'translateY(-0.04em)',
                }}
              />
            </h2>

            {/* small monogram beneath — a quiet K Ch initial-cap, in turmeric */}
            <span
              className="mt-5 inline-flex items-center gap-2 font-display"
              style={{
                fontSize: '0.85rem',
                letterSpacing: '0.32em',
                color: TURMERIC,
                textTransform: 'uppercase',
              }}
            >
              <span
                aria-hidden
                style={{
                  display: 'inline-block',
                  width: 16,
                  height: 1,
                  background: TURMERIC,
                }}
              />
              By Kishwar Chowdhury
            </span>

            <p
              className="mt-8 max-w-md font-sans"
              style={{ fontSize: '1.05rem', lineHeight: 1.7, color: INK, opacity: 0.85 }}
            >
              Bengali recipes, written from a Melbourne kitchen.
            </p>

            <p
              className="mt-3 font-sans uppercase"
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.34em',
                color: INK,
                opacity: 0.6,
              }}
            >
              Hardie Grant &nbsp;·&nbsp; 23 June 2026
            </p>

            <Link
              href="/book"
              className="mt-10 inline-flex items-center gap-3 no-underline"
              style={{
                background: POMEGRANATE,
                color: PAPERBARK,
                padding: '0.95rem 1.6rem',
                borderRadius: 999,
                fontSize: '0.7rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
              }}
            >
              Pre-order
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// RECIPES  —  six cards, 3×2, no rotation, no stamps, no
// polaroid edges. Just photography + a clean caption.
// ─────────────────────────────────────────────────────────────
type RecipeTile = {
  title: string;
  cat: string;
  img: string;
  time: string;
};

const RECIPE_TILES: RecipeTile[] = [
  { title: 'Bengali fish curry',        cat: 'Fish & Seafood',   img: '/images/recipes/Fish & Seafood.jpg',   time: '40 min' },
  { title: 'Slow-cooked beef',          cat: 'Meat',             img: '/images/recipes/Meat.jpg',             time: '2 hr 20' },
  { title: 'Steamed rice & breads',     cat: 'Rice & Breads',    img: '/images/recipes/Rice & Breads.jpg',    time: '35 min' },
  { title: 'Street-food classics',      cat: 'Street Food',      img: '/images/recipes/Street Food.jpg',      time: '25 min' },
  { title: 'A Bengali classics primer', cat: 'Bengali Classics', img: '/images/recipes/Bengali Classics.jpg', time: '1 hr' },
  { title: 'Tea & afters',              cat: 'Tea & Coffee',     img: '/images/recipes/tea-and-coffe.jpg',    time: '15 min' },
];

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

// Six different organic masks — one per recipe card. The variety
// reads as a curated photo essay (each chapter gets its own glyph)
// while staying within the brand's pebble/arch vocabulary.
const RECIPE_SHAPES: string[] = [
  '50% 50% 6px 6px / 36% 36% 6px 6px',   // I.   Arch
  '63% 37% 56% 44% / 49% 60% 40% 51%',   // II.  Asymmetric pebble
  '50% / 50%',                            // III. Tall ellipse
  '8% 70% 8% 70% / 70% 8% 70% 8%',       // IV.  Eye / leaf
  '50%',                                  // V.   Circle
  '34% 66% 34% 66% / 38% 62% 38% 62%',   // VI.  Soft squircle
];

function Recipes() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: [
          'radial-gradient(50% 50% at 100% 0%, rgba(94, 107, 53, 0.10), transparent 70%)',
          'radial-gradient(50% 50% at 0% 100%, rgba(180, 123, 31, 0.06), transparent 72%)',
          PAPERBARK,
        ].join(', '),
      }}
    >
      {/* on-theme animated motif — small leaf cluster top-right.
          Uses the same gentle keyframes language as the cookbook icons. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes v2-leaf-sway {
            0%, 100% { transform: rotate(-3deg); }
            50%      { transform: rotate(4deg); }
          }
          .v2-leaf { animation: v2-leaf-sway 6s ease-in-out infinite; transform-origin: 50% 90%; }
          @media (prefers-reduced-motion: reduce) {
            .v2-leaf { animation: none !important; }
          }
        `,
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 80 80"
        fill="none"
        className="pointer-events-none absolute"
        style={{ top: 36, right: 56, width: 64, height: 64, opacity: 0.85 }}
      >
        <g className="v2-leaf">
          {/* eucalyptus-style leaf pair */}
          <path d="M40 72 Q 28 50 36 30 Q 44 12 40 4" stroke={TURMERIC} strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="28" cy="46" rx="7" ry="3" transform="rotate(-32 28 46)" stroke={TURMERIC} strokeWidth="1.2" fill="none" />
          <ellipse cx="48" cy="38" rx="7" ry="3" transform="rotate(28 48 38)"   stroke={TURMERIC} strokeWidth="1.2" fill="none" />
          <ellipse cx="32" cy="28" rx="6" ry="2.5" transform="rotate(-20 32 28)" stroke={TURMERIC} strokeWidth="1.2" fill="none" />
          <ellipse cx="48" cy="20" rx="6" ry="2.5" transform="rotate(32 48 20)"  stroke={TURMERIC} strokeWidth="1.2" fill="none" />
        </g>
      </svg>

      <div className="mx-auto max-w-[1480px] px-8 py-28 md:px-16 md:py-40">
        {/* Section header — bigger headline + gilt chapter rule on the left */}
        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <div className="relative max-w-3xl">
            {/* gilt chapter rule */}
            <span
              aria-hidden
              className="pointer-events-none absolute hidden md:block"
              style={{
                left: -22,
                top: '8%',
                height: '70%',
                width: 2,
                background: `linear-gradient(180deg, ${TURMERIC}, ${TURMERIC}80 80%, transparent)`,
              }}
            />
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                fontWeight: 380,
                lineHeight: 1,
                letterSpacing: '-0.025em',
                color: INK,
              }}
            >
              Recipes that{' '}
              <span style={{ fontStyle: 'italic', color: EUCALYPT }}>read like letters.</span>
            </h2>
          </div>
          <Link
            href="/recipes"
            className="group inline-flex items-center gap-2 font-sans uppercase no-underline"
            style={{
              color: INK,
              fontSize: '0.68rem',
              letterSpacing: '0.32em',
              borderBottom: `1px solid ${INK}`,
              paddingBottom: 4,
            }}
          >
            All recipes
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        {/* Chapter cards — ordinal numeral, hairline-framed image,
            display-serif title, small-caps meta with prep time. */}
        <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {RECIPE_TILES.map((r, i) => (
            <li key={r.title} className="group">
              <Link href="/recipes" className="block no-underline" style={{ color: INK }}>
                {/* Top row — ordinal numeral + hairline ruled out to the right */}
                <div className="flex items-center gap-4">
                  <span
                    className="font-display"
                    style={{
                      fontSize: '1.05rem',
                      letterSpacing: '0.04em',
                      color: TURMERIC,
                      fontStyle: 'italic',
                      transition: 'color 300ms, transform 300ms',
                    }}
                  >
                    Nº&nbsp;{ROMAN[i]}
                  </span>
                  <span
                    aria-hidden
                    className="flex-1"
                    style={{
                      height: 1,
                      background: `linear-gradient(90deg, ${TURMERIC}55, ${RULE})`,
                    }}
                  />
                </div>

                {/* Hairline-framed image — masked per-card with a different
                    organic shape so the row reads as a curated photo essay. */}
                <div
                  className="relative mt-4 w-full overflow-hidden"
                  style={{
                    aspectRatio: '4 / 5',
                    borderRadius: RECIPE_SHAPES[i],
                    border: `1px solid rgba(43,26,38,0.18)`,
                    boxShadow: 'inset 0 0 0 4px rgba(43,26,38,0.04)',
                    background: PAPERBARK,
                  }}
                >
                  <Image
                    src={r.img}
                    alt={r.title}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                  {/* faint inner hairline that hugs the mask shape */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute"
                    style={{
                      inset: 8,
                      borderRadius: RECIPE_SHAPES[i],
                      border: `1px solid rgba(246, 239, 221, 0.45)`,
                    }}
                  />
                </div>

                {/* Title + meta */}
                <h3
                  className="mt-5 font-display"
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 420,
                    color: INK,
                    lineHeight: 1.15,
                    letterSpacing: '-0.01em',
                    transition: 'color 300ms',
                  }}
                >
                  {r.title}
                </h3>

                <div
                  className="mt-2 flex items-center gap-3 font-sans uppercase"
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.32em',
                    color: INK,
                    opacity: 0.65,
                  }}
                >
                  <span>{r.cat}</span>
                  <span aria-hidden style={{ color: TURMERIC }}>·</span>
                  <span>{r.time}</span>
                </div>

                {/* Read recipe — appears on hover */}
                <span
                  className="mt-3 inline-flex items-center gap-2 font-sans uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    fontSize: '0.58rem',
                    letterSpacing: '0.32em',
                    color: TURMERIC,
                  }}
                >
                  Read recipe
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// NEWSLETTER  —  centered, a single quiet column.
// One eucalypt rule above, one below. Big serif headline.
// ─────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────
// GALLERY  —  "Around the table"
// Asymmetric editorial photo spread. Uses the same premium
// vocabulary as the recipe cards: hairline ink frames, soft
// inset paper-edge shadow, hover scale, a turmeric corner-tick
// that reveals on hover. Layout: one feature image on the left
// (spans two rows), then a 2×2 grid of supporting images,
// then one full-width wide image below.
// ─────────────────────────────────────────────────────────────
type GalleryItem = { src: string; alt: string; span: string };

const GALLERY_ITEMS: GalleryItem[] = [
  { src: '/images/gallery/1.jpeg',  alt: 'Cooking, hands at the bench',           span: 'md:col-span-6 md:row-span-2' },
  { src: '/images/gallery/12.jpeg', alt: 'Plated dish, a Bengali table',          span: 'md:col-span-3 md:row-span-1' },
  { src: '/images/gallery/28.jpeg', alt: 'Spices and aromatics',                  span: 'md:col-span-3 md:row-span-1' },
  { src: '/images/gallery/45.jpeg', alt: 'Family meal, shared plate',             span: 'md:col-span-3 md:row-span-1' },
  { src: '/images/gallery/67.jpeg', alt: 'Pomegranate, cut in halves',            span: 'md:col-span-3 md:row-span-1' },
  { src: '/images/gallery/88.jpeg', alt: 'A wide pan, slow-cooked stew',          span: 'md:col-span-12 md:row-span-1' },
];

function Gallery() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: [
          'radial-gradient(40% 50% at 0% 0%, rgba(94, 107, 53, 0.07), transparent 70%)',
          'radial-gradient(40% 50% at 100% 100%, rgba(166, 35, 51, 0.06), transparent 72%)',
          '#F1E9D4',
        ].join(', '),
      }}
    >
      <div className="mx-auto max-w-[1480px] px-8 py-28 md:px-16 md:py-40">
        {/* Section header — bigger headline + gilt chapter rule */}
        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <div className="relative max-w-3xl">
            <span
              aria-hidden
              className="pointer-events-none absolute hidden md:block"
              style={{
                left: -22,
                top: '8%',
                height: '70%',
                width: 2,
                background: `linear-gradient(180deg, ${TURMERIC}, ${TURMERIC}80 80%, transparent)`,
              }}
            />
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                fontWeight: 380,
                lineHeight: 1,
                letterSpacing: '-0.025em',
                color: INK,
              }}
            >
              Around the{' '}
              <span style={{ fontStyle: 'italic', color: POMEGRANATE }}>table.</span>
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 font-sans uppercase no-underline"
            style={{
              color: INK,
              fontSize: '0.68rem',
              letterSpacing: '0.32em',
              borderBottom: `1px solid ${INK}`,
              paddingBottom: 4,
            }}
          >
            See more
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        {/* Asymmetric editorial grid — 12 cols, mixed spans */}
        <ul className="mt-16 grid auto-rows-[18rem] grid-cols-1 gap-6 md:grid-cols-12 md:auto-rows-[20rem]">
          {GALLERY_ITEMS.map((g, i) => (
            <li key={g.src} className={`group ${g.span}`}>
              <figure
                className="relative h-full w-full overflow-hidden"
                style={{
                  border: `1px solid rgba(43,26,38,0.18)`,
                  boxShadow: 'inset 0 0 0 4px rgba(43,26,38,0.04), 0 12px 32px -16px rgba(43,26,38,0.25)',
                  background: PAPERBARK,
                }}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                />
                {/* turmeric corner-tick, hover reveal */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    top: 10,
                    right: 10,
                    width: 18,
                    height: 18,
                    borderTop: `2px solid ${TURMERIC}`,
                    borderRight: `2px solid ${TURMERIC}`,
                  }}
                />
                {/* tiny ordinal label, bottom-left, hover reveal */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-2 px-2 py-1 font-sans uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    fontSize: '0.56rem',
                    letterSpacing: '0.32em',
                    color: PAPERBARK,
                    background: 'rgba(43,26,38,0.72)',
                  }}
                >
                  Nº&nbsp;{String(i + 1).padStart(2, '0')}
                </span>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: [
          'radial-gradient(60% 60% at 20% 0%, rgba(180, 123, 31, 0.10), transparent 70%)',
          'radial-gradient(55% 55% at 100% 100%, rgba(166, 35, 51, 0.06), transparent 72%)',
          'linear-gradient(180deg, #F4ECD4 0%, #EFE4C5 100%)',
        ].join(', '),
      }}
    >
      {/* envelope animation keyframes — flap dips and the wax-seal pulses */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes v2-env-float {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-4px); }
          }
          @keyframes v2-seal-pulse {
            0%, 100% { transform: scale(1);    opacity: 0.95; }
            50%      { transform: scale(1.06); opacity: 1; }
          }
          @keyframes v2-flap-dip {
            0%, 100% { transform: rotate(0deg); }
            50%      { transform: rotate(-3deg); }
          }
          .v2-env   { animation: v2-env-float 4.5s ease-in-out infinite; transform-origin: center; }
          .v2-flap  { animation: v2-flap-dip   5s   ease-in-out infinite; transform-origin: 60px 30px; }
          .v2-seal  { animation: v2-seal-pulse 3.2s ease-in-out infinite; transform-origin: 60px 50px; }
          @media (prefers-reduced-motion: reduce) {
            .v2-env, .v2-flap, .v2-seal { animation: none !important; }
          }
        `,
        }}
      />

      <div className="mx-auto max-w-[1480px] px-8 py-28 md:px-16 md:py-40">
        {/* Museum-mat card around the form — paperbark background,
            outer hairline, faint inner turmeric rule, four gilt-corner
            brackets. Same vocabulary as the cookbook frame so the two
            premium moments rhyme. */}
        <div
          className="relative mx-auto"
          style={{
            maxWidth: '44rem',
            padding: 'clamp(2rem, 4vw, 3.5rem)',
            background: PAPERBARK,
            border: `1px solid ${RULE}`,
            boxShadow: [
              '0 1px 0 rgba(43,26,38,0.04)',
              '0 32px 70px -32px rgba(43,26,38,0.32)',
            ].join(', '),
          }}
        >
          {/* faint inner turmeric mat rule */}
          <div
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              inset: 12,
              border: `1px solid ${TURMERIC}33`,
            }}
          />

          {/* four turmeric gilt corner brackets */}
          {[
            { top: -1, left: -1, bt: true, bl: true },
            { top: -1, right: -1, bt: true, br: true },
            { bottom: -1, left: -1, bb: true, bl: true },
            { bottom: -1, right: -1, bb: true, br: true },
          ].map((c, i) => (
            <span
              key={i}
              aria-hidden
              className="pointer-events-none absolute"
              style={{
                width: 24,
                height: 24,
                top: c.top,
                left: c.left,
                right: c.right,
                bottom: c.bottom,
                borderTop:    c.bt ? `2px solid ${TURMERIC}` : 'none',
                borderBottom: c.bb ? `2px solid ${TURMERIC}` : 'none',
                borderLeft:   c.bl ? `2px solid ${TURMERIC}` : 'none',
                borderRight:  c.br ? `2px solid ${TURMERIC}` : 'none',
              }}
            />
          ))}

          <div className="relative text-center">
            {/* Sealed envelope — animated, turmeric foil ink */}
            <svg
              aria-hidden
              viewBox="0 0 120 80"
              fill="none"
              className="mx-auto v2-env"
              style={{ width: 88, height: 60, opacity: 0.95 }}
            >
              {/* envelope body */}
              <rect
                x="10" y="22" width="100" height="56"
                rx="3"
                stroke={INK}
                strokeWidth="1.5"
                fill={PAPERBARK}
              />
              {/* envelope creases (left & right diagonals from base to centre) */}
              <path
                d="M10 22 L 60 56 L 110 22"
                stroke={INK}
                strokeWidth="1.2"
                opacity="0.55"
              />
              {/* the flap — slightly dipping */}
              <g className="v2-flap">
                <path
                  d="M10 22 L 60 4 L 110 22"
                  stroke={TURMERIC}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  fill={PAPERBARK}
                />
              </g>
              {/* wax seal — pomegranate, pulses softly */}
              <g className="v2-seal">
                <circle cx="60" cy="50" r="9" fill={POMEGRANATE} />
                <circle cx="60" cy="50" r="9" fill="none" stroke={TURMERIC} strokeWidth="1" opacity="0.7" />
                <text
                  x="60" y="54"
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontSize="9"
                  fontStyle="italic"
                  fill={PAPERBARK}
                >K</text>
              </g>
            </svg>

            <h2
              className="mt-6 font-display"
              style={{
                fontSize: 'clamp(2rem, 4.4vw, 3.6rem)',
                fontWeight: 380,
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
              }}
            >
              Once a month, a{' '}
              <span style={{ fontStyle: 'italic', color: POMEGRANATE }}>letter</span>{' '}
              from the kitchen.
            </h2>

            <p
              className="mx-auto mt-6 max-w-md font-sans"
              style={{
                fontSize: '1.02rem',
                lineHeight: 1.7,
                color: INK,
                opacity: 0.82,
              }}
            >
              A recipe you can&apos;t find elsewhere, the story behind it, and
              what&apos;s in season on the Naarm benches that week. No spam, no
              tracking, no upsell.
            </p>

            <form
              action="/api/subscribe"
              method="post"
              className="mx-auto mt-10 flex max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              aria-label="Subscribe to the newsletter"
            >
              <label className="sr-only" htmlFor="email-v2">
                Email
              </label>
              <input
                id="email-v2"
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="flex-1 font-sans outline-none transition-[border-color,box-shadow] duration-300 focus:[box-shadow:inset_0_-1px_0_0_var(--accent)]"
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderBottom: `1px solid ${RULE}`,
                  padding: '0.85rem 0.25rem',
                  fontSize: '1rem',
                  color: INK,
                  ['--accent' as any]: TURMERIC,
                }}
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 font-sans uppercase transition-transform duration-300 hover:[transform:translateY(-1px)]"
                style={{
                  background: INK,
                  color: PAPERBARK,
                  padding: '0.95rem 1.7rem',
                  borderRadius: 999,
                  fontSize: '0.68rem',
                  letterSpacing: '0.3em',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: `0 6px 22px -10px rgba(43,26,38,0.55)`,
                }}
              >
                <span
                  aria-hidden
                  style={{
                    display: 'inline-block',
                    width: 5,
                    height: 5,
                    borderRadius: 999,
                    background: TURMERIC,
                  }}
                />
                Subscribe
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// FOOTER  —  quieter than v1. Same offer, less paint.
// Single deep eucalypt-aubergine band, no spinning brand-values
// strip, no rotated marks.
// ─────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: INK, color: PAPERBARK }}>
      <div className="mx-auto max-w-[1480px] px-8 py-20 md:px-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <span
              className="font-display"
              style={{
                fontSize: '1.35rem',
                fontWeight: 500,
                letterSpacing: '-0.01em',
              }}
            >
              Kishwar Chowdhury
            </span>
            <p
              className="mt-6 max-w-sm font-display"
              style={{
                fontStyle: 'italic',
                fontSize: '1.15rem',
                lineHeight: 1.45,
                color: 'rgba(246,239,221,0.82)',
              }}
            >
              A Bengali table, written from Australia.
            </p>
            <p
              className="mt-8 font-sans uppercase"
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.36em',
                color: 'rgba(246,239,221,0.55)',
              }}
            >
              Naarm &nbsp;·&nbsp; Melbourne &nbsp;·&nbsp; Australia
            </p>
            <a
              href="mailto:hello@kishwar.com.au"
              className="mt-3 inline-block font-sans no-underline"
              style={{ color: 'rgba(246,239,221,0.85)', fontSize: '0.95rem' }}
            >
              hello@kishwar.com.au
            </a>
          </div>

          {[
            {
              h: 'Explore',
              links: [
                ['Recipes', '/recipes'],
                ['About', '/about'],
                ['Cookbook', '/book'],
                ['Journal', '/blog'],
              ],
            },
            {
              h: 'More',
              links: [
                ['Events', '/events'],
                ['Press', '/press'],
                ['Newsletter', '/newsletter'],
                ['Contact', '/contact'],
              ],
            },
            {
              h: 'Follow',
              links: [
                ['Instagram', 'https://instagram.com/kishwar_chowdhury'],
                ['Facebook', 'https://facebook.com/kishwarmasterchef'],
                ['X', 'https://twitter.com/Kishjustathome'],
                ['LinkedIn', 'https://linkedin.com/in/kishwar-chowdhury-57bbba168'],
              ],
            },
          ].map((col) => (
            <div key={col.h}>
              <h3
                className="font-sans uppercase"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.36em',
                  color: OCHRE,
                }}
              >
                {col.h}
              </h3>
              <ul className="mt-5 space-y-3 font-sans" style={{ fontSize: '0.95rem' }}>
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="no-underline transition-colors duration-300"
                      style={{ color: 'rgba(246,239,221,0.85)' }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-16 flex flex-col-reverse items-start gap-6 pt-8 font-sans uppercase md:flex-row md:items-center md:justify-between"
          style={{
            borderTop: '1px solid rgba(246,239,221,0.15)',
            fontSize: '0.6rem',
            letterSpacing: '0.32em',
            color: 'rgba(246,239,221,0.55)',
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} Kishwar Chowdhury &nbsp;·&nbsp; All rights reserved.
          </div>
          <div className="flex gap-8">
            <Link href="/v2" style={{ color: 'rgba(246,239,221,0.85)' }} className="no-underline">
              Version 02
            </Link>
            <Link href="/" style={{ color: 'rgba(246,239,221,0.55)' }} className="no-underline">
              Version 01
            </Link>
            <Link href="/privacy" style={{ color: 'rgba(246,239,221,0.55)' }} className="no-underline">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
