// ============================================================
// SOCIAL PROOF  —  Ⅵ. As Featured In
// Press strip rendered as a deep-aubergine full-bleed band so it
// reads as a distinct chapter break from §Ⅴ (cream recipes grid)
// above and §Ⅶ (cream newsletter) below. Cream type on aubergine
// is the classic editorial "as seen in" treatment; saffron remains
// the single accent.
// ============================================================
const OUTLETS = [
  'MasterChef Australia',
  'SBS Food',
  'TEDx',
  'Cricket Australia',
  'Crown Melbourne',
  'NGV',
  'World Vision',
  'marie claire',
];

function DividerCream({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 14"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`h-3.5 w-full ${className}`}
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 20} 0)`}>
          <circle cx="6" cy="7" r="1.6" fill="#F2E6C9" opacity="0.55" />
          <path d="M10 7 L 18 7" stroke="#F2E6C9" strokeWidth="0.9" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

export function SocialProof() {
  return (
    <section className="relative py-28 md:py-36 text-warm-cream">
      {/* full-bleed band, mirrors the trick used in §Ⅳ FeaturedCookbook */}
      <div
        aria-hidden
        className="absolute inset-y-0 -left-12 -right-12 -z-10 bg-aubergine-deep"
      />

      <DividerCream className="mx-auto max-w-3xl" />

      <div className="mt-10 flex items-center justify-center gap-3 font-sans text-eyebrow uppercase tracking-eyebrow text-warm-cream/80 md:mt-12">
        <span className="font-display text-2xl italic leading-none text-saffron tracking-normal">
          Ⅵ
        </span>
        <span className="block h-px w-14 bg-warm-cream/45" />
        <span>As Featured In</span>
      </div>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 font-display text-2xl italic text-warm-cream/85 md:gap-x-14 md:text-3xl">
        {OUTLETS.map((label, i) => (
          <li key={label} className="flex items-center gap-x-10 md:gap-x-14">
            {label}
            {i < OUTLETS.length - 1 && (
              <span className="font-sans text-base text-saffron" aria-hidden="true">
                ✦
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-12 max-w-3xl">
        <DividerCream />
      </div>
    </section>
  );
}
