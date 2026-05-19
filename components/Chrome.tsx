// ============================================================
// CHROME  —  the persistent shell around every page:
// PageFrame · Nav · PageNumber · Signature · TagStrip · Footer
// ============================================================
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────
// PageFrame  —  the printed-page hairline border that wraps
// everything except the footer. Includes top-right page number
// and bottom-left city signature.
// ─────────────────────────────────────────────────────────────
export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-frame relative min-h-screen p-5 md:p-8">
      {/* Top-right — launch countdown reminder, on every page */}
      <div className="absolute right-6 top-6 z-10 hidden font-display text-[0.95rem] italic text-aubergine/60 md:right-12 md:top-10 md:block">
        <span className="font-sans not-italic text-caption uppercase tracking-widest text-aubergine/55">
          Smoke Rice Water
        </span>
        <span className="mx-2 text-pomegranate not-italic">·</span>
        23 June 2026
      </div>

      {/* Bottom-left — city signature */}
      <div className="absolute bottom-6 left-6 z-10 font-sans text-caption uppercase tracking-widest text-aubergine/55 md:bottom-10 md:left-12">
        Naarm <span className="text-pomegranate">·</span> Melbourne{' '}
        <span className="text-pomegranate">·</span> Australia
      </div>

      <div className="relative z-[2] px-6 py-6 md:px-12 md:py-10">{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Nav  —  Monogram · 6 links · Issue marker
// ─────────────────────────────────────────────────────────────
const NAV_LINKS: Array<{ label: string; href: string }> = [
  { label: 'Recipes',        href: '/recipes' },
  { label: 'About',          href: '/about' },
  { label: 'Collaborations', href: '/collaborations' },
  { label: 'Book',           href: '/book' },
  { label: 'Blog',           href: '/blog' },
  { label: 'Contact',        href: '/contact' },
];

export function Nav() {
  return (
    <nav
      aria-label="primary"
      className="flex animate-rise items-center justify-between gap-8 border-b border-aubergine/20 pb-6 opacity-0"
      style={{ animationDelay: '0.05s' }}
    >
      <Logo />

      <ul className="hidden gap-6 font-sans text-eyebrow uppercase tracking-eyebrow md:flex md:gap-10">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="group relative inline-block py-1 text-aubergine no-underline transition-colors duration-400 hover:text-pomegranate"
            >
              {label}
              <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-saffron transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>

      {/* Pre-order CTA — drives the June 2026 cookbook launch */}
      <Link
        href="/book"
        className="group hidden items-center gap-2.5 rounded-full bg-aubergine px-5 py-2.5 font-sans text-eyebrow uppercase tracking-eyebrow text-warm-cream no-underline transition-all duration-[420ms] ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-pomegranate sm:inline-flex"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-saffron" />
        Pre-order
        <span className="inline-block transition-transform duration-[420ms] group-hover:translate-x-1.5">
          →
        </span>
      </Link>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
// Logo  —  a confidently typeset wordmark, no icon. Italic
// Editorial Serif name + mono small-caps tagline. The pattern
// used by Ottolenghi, Donna Hay, Anna Jones, Tartine — premium
// chef/author brands lean on typography, not monograms.
// A tiny pomegranate diamond glyph leads the tagline as the
// only ornament — small, refined, brand-specific.
// ─────────────────────────────────────────────────────────────
function Logo({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const isDark = theme === 'dark';
  const wordmark    = isDark ? 'text-warm-cream'    : 'text-aubergine';
  const hoverColor  = isDark ? 'group-hover:text-saffron' : 'group-hover:text-pomegranate';
  const tagline     = isDark ? 'text-warm-cream/65' : 'text-aubergine/60';
  const diamond     = isDark ? 'text-saffron'       : 'text-pomegranate';
  const separator   = isDark ? 'text-warm-cream/30' : 'text-aubergine/30';

  return (
    <Link
      href="/"
      aria-label="Kishwar Chowdhury — home"
      className="group inline-flex flex-col items-start leading-none no-underline"
    >
      <span className={`font-display text-[1.05rem] italic tracking-[-0.01em] transition-colors duration-500 md:text-[1.2rem] ${wordmark} ${hoverColor}`}>
        Kishwar Chowdhury
      </span>
      <span className={`mt-1 inline-flex items-center gap-1.5 font-sans text-[0.5rem] uppercase tracking-[0.3em] ${tagline}`}>
        <span className={diamond} aria-hidden="true">
          ◆
        </span>
        Chef <span className={separator}>·</span> Author{' '}
        <span className={separator}>·</span> Naarm
      </span>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
// The 8 brand values from the bottom strip of moodboard 2.jpeg.
// They live in the footer as a quiet static line — see Footer.
// ─────────────────────────────────────────────────────────────
const BRAND_VALUES = [
  'Rooted in Heritage',
  'Third Culture',
  'Modern Australian',
  'Worldly',
  'Intelligent',
  'Warm',
  'Joyful',
  'Made to be Shared',
];

// ─────────────────────────────────────────────────────────────
// Footer  —  full sitemap + socials + mini newsletter
// ─────────────────────────────────────────────────────────────
const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Recipes',        href: '/recipes' },
      { label: 'About',          href: '/about' },
      { label: 'The Cookbook',   href: '/book' },
      { label: 'Collaborations', href: '/collaborations' },
      { label: 'Blog',           href: '/blog' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'Events',          href: '/events' },
      { label: 'Press & Media',   href: '/press' },
      { label: 'Newsletter',      href: '/newsletter' },
      { label: 'Contact',         href: '/contact' },
    ],
  },
  {
    heading: 'Follow',
    links: [
      { label: 'Instagram', href: 'https://instagram.com/kishwar_chowdhury' },
      { label: 'Facebook',  href: 'https://facebook.com/kishwarmasterchef' },
      { label: 'X / Twitter', href: 'https://twitter.com/Kishjustathome' },
      { label: 'LinkedIn',  href: 'https://linkedin.com/in/kishwar-chowdhury-57bbba168' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-aubergine text-warm-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo theme="dark" />
            <p className="mt-6 max-w-xs font-display text-xl italic leading-snug text-warm-cream/85">
              Food as archive. Design as memory. Colour as appetite.
            </p>
            <p className="mt-8 font-sans text-caption uppercase tracking-widest text-warm-cream/55">
              Naarm <span className="text-saffron">·</span> Melbourne{' '}
              <span className="text-saffron">·</span> Australia
            </p>
            <a
              href="mailto:hello@kishwar.com.au"
              className="mt-2 inline-block font-sans text-sm text-warm-cream/85 underline-offset-4 hover:underline"
            >
              hello@kishwar.com.au
            </a>
          </div>

          {FOOTER_COLUMNS.map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="font-sans text-eyebrow uppercase tracking-eyebrow text-saffron">
                {heading}
              </h3>
              <ul className="mt-5 space-y-3 font-sans text-sm">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-warm-cream/85 no-underline transition-colors hover:text-saffron"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand values — static line, ported from the old TagStrip */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-warm-cream/15 pt-8 font-sans text-caption uppercase tracking-[0.32em] text-warm-cream/55">
          {BRAND_VALUES.map((value, i) => (
            <span key={value} className="inline-flex items-center gap-x-4">
              <span>{value}</span>
              {i < BRAND_VALUES.length - 1 && (
                <span className="text-saffron" aria-hidden="true">
                  ✦
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-col-reverse items-start gap-6 pt-6 font-sans text-caption uppercase tracking-widest text-warm-cream/55 md:flex-row md:items-center md:justify-between">
          <div>
            &copy; {new Date().getFullYear()} Kishwar Chowdhury &nbsp;
            <span className="text-saffron">✦</span> &nbsp;All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-saffron">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-saffron">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
