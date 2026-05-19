// ============================================================
// UI PRIMITIVES  —  small reusable bits used on every page
// ============================================================
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────
// Eyebrow — Roman numeral + label (above every section heading)
// ─────────────────────────────────────────────────────────────
export function Eyebrow({
  numeral,
  label,
  className = '',
}: {
  numeral?: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/80 ${className}`}
    >
      {numeral && (
        <span className="font-display text-2xl italic leading-none text-pomegranate tracking-normal">
          {numeral}
        </span>
      )}
      <span className="block h-px w-14 bg-aubergine/45" />
      <span>{label}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Button — two variants: pill aubergine, or underlined ghost
// ─────────────────────────────────────────────────────────────
export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
}) {
  const base =
    'inline-flex items-center gap-2.5 font-sans text-eyebrow uppercase tracking-eyebrow no-underline transition-all duration-[420ms] ease-[cubic-bezier(0.65,0,0.35,1)]';

  if (variant === 'ghost') {
    return (
      <Link
        href={href}
        className={`${base} py-1 border-b border-current text-aubergine hover:text-pomegranate ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`group ${base} rounded-full bg-aubergine px-7 py-4 text-warm-cream hover:bg-pomegranate ${className}`}
    >
      {children}
      <span className="inline-block transition-transform duration-[420ms] group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────
// SectionTitle — Editorial-Serif display title, used inside sections
// ─────────────────────────────────────────────────────────────
export function SectionTitle({
  children,
  className = '',
  as: Tag = 'h2',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'h2' | 'h3';
}) {
  return (
    <Tag
      className={`font-display text-aubergine-deep leading-[0.95] tracking-[-0.025em] text-[clamp(2.25rem,5vw,4rem)] ${className}`}
    >
      {children}
    </Tag>
  );
}
