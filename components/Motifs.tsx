// ============================================================
// MOTIFS  —  the 7 named pieces of the moodboard's
// "Graphic System" panel (2.jpeg): River · Rice Grain · Spice
// Dots · Arch Frame · Botanical · Sun / Seed · Border Language.
// Plus two derived utilities: Swoosh + Stamp.
// All are SVG, all are aria-hidden, all take a className.
// ============================================================

type MotifProps = { className?: string };

// ─────────────────────────────────────────────────────────────
// River — wavy horizon line
// ─────────────────────────────────────────────────────────────
export function River({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 1200 22"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-6 w-full stroke-aubergine opacity-55 ${className}`}
    >
      <path
        d="M0 11 Q 30 2, 60 11 T 120 11 T 180 11 T 240 11 T 300 11 T 360 11 T 420 11 T 480 11 T 540 11 T 600 11 T 660 11 T 720 11 T 780 11 T 840 11 T 900 11 T 960 11 T 1020 11 T 1080 11 T 1140 11 T 1200 11"
        fill="none"
        strokeWidth={1.25}
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// SpiceDots — cluster of pomegranate seeds
// ─────────────────────────────────────────────────────────────
export function SpiceDots({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 180 110" aria-hidden="true" className={className}>
      <ellipse cx="20"  cy="42" rx="6"   ry="4.5" fill="#B82230" transform="rotate(-18 20 42)" />
      <ellipse cx="40"  cy="28" rx="5.5" ry="4"   fill="#8A1623" transform="rotate(22 40 28)" />
      <ellipse cx="60"  cy="44" rx="6.5" ry="5"   fill="#B82230" transform="rotate(-6 60 44)" />
      <ellipse cx="34"  cy="60" rx="5"   ry="4"   fill="#8A1623" transform="rotate(38 34 60)" />
      <ellipse cx="76"  cy="32" rx="6"   ry="4.5" fill="#B82230" transform="rotate(14 76 32)" />
      <ellipse cx="94"  cy="52" rx="5.5" ry="4.5" fill="#8A1623" transform="rotate(-22 94 52)" />
      <ellipse cx="112" cy="38" rx="6"   ry="4"   fill="#B82230" transform="rotate(10 112 38)" />
      <ellipse cx="128" cy="58" rx="5"   ry="4"   fill="#8A1623" transform="rotate(-28 128 58)" />
      <ellipse cx="72"  cy="68" rx="6"   ry="4.5" fill="#B82230" transform="rotate(28 72 68)" />
      <ellipse cx="52"  cy="80" rx="5"   ry="4"   fill="#8A1623" transform="rotate(-12 52 80)" />
      <ellipse cx="100" cy="82" rx="5.5" ry="4"   fill="#B82230" transform="rotate(34 100 82)" />
      <ellipse cx="146" cy="44" rx="5"   ry="3.8" fill="#8A1623" transform="rotate(8 146 44)" />
      <ellipse cx="162" cy="62" rx="5.5" ry="4"   fill="#B82230" transform="rotate(-18 162 62)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// RiceGrain — neutral pistachio/fig seed cluster
// ─────────────────────────────────────────────────────────────
export function RiceGrain({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 100 70" aria-hidden="true" className={className}>
      {[
        [18, 20, 12], [30, 14, -10], [44, 22, 25], [22, 40, 8], [38, 48, -18],
        [56, 36, 14], [70, 24, -22], [82, 38, 18], [58, 54, -8], [74, 58, 22],
      ].map(([cx, cy, r], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="4"
          ry="2"
          fill={i % 2 === 0 ? '#5E6B35' : '#B5C68C'}
          transform={`rotate(${r} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// SunSeed — saffron sun, the moodboard's "Sun / Seed" motif
// ─────────────────────────────────────────────────────────────
export function SunSeed({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%"  stopColor="#E5A23A" />
          <stop offset="70%" stopColor="#B47B1F" />
          <stop offset="71%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="38" fill="url(#sun)" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Botanical — variable plant line-art (fig / pomegranate / leaf)
// ─────────────────────────────────────────────────────────────
export function Botanical({
  className = '',
  variant = 'fig',
}: MotifProps & { variant?: 'fig' | 'pomegranate' | 'leaf' | 'eucalyptus' }) {
  if (variant === 'eucalyptus') {
    return (
      <svg viewBox="0 0 240 100" aria-hidden="true" className={className} fill="none">
        {/* Drooping eucalyptus stem */}
        <path
          d="M10 30 Q 80 42, 130 38 Q 180 36, 230 54"
          stroke="#5E6B35"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        {/* Lance-shaped leaves in opposite pairs */}
        <g fill="#B5C68C" stroke="#5E6B35" strokeWidth={0.8}>
          <ellipse cx="35"  cy="14" rx="14" ry="4.5" transform="rotate(-32 35 14)" />
          <ellipse cx="35"  cy="48" rx="14" ry="4.5" transform="rotate(32 35 48)" />
          <ellipse cx="72"  cy="16" rx="15" ry="5"   transform="rotate(-22 72 16)" />
          <ellipse cx="72"  cy="58" rx="15" ry="5"   transform="rotate(22 72 58)" />
          <ellipse cx="115" cy="14" rx="14" ry="4.5" transform="rotate(-28 115 14)" />
          <ellipse cx="115" cy="58" rx="14" ry="4.5" transform="rotate(28 115 58)" />
          <ellipse cx="158" cy="12" rx="13" ry="4"   transform="rotate(-18 158 12)" />
          <ellipse cx="158" cy="56" rx="13" ry="4"   transform="rotate(18 158 56)" />
          <ellipse cx="200" cy="16" rx="14" ry="4.5" transform="rotate(-25 200 16)" />
          <ellipse cx="200" cy="68" rx="14" ry="4.5" transform="rotate(25 200 68)" />
        </g>
        {/* Small gum nuts */}
        <circle cx="98"  cy="40" r={3}   fill="#5E6B35" />
        <circle cx="142" cy="38" r={2.5} fill="#5E6B35" />
        <circle cx="182" cy="44" r={3}   fill="#5E6B35" />
      </svg>
    );
  }
  if (variant === 'pomegranate') {
    return (
      <svg viewBox="0 0 100 130" aria-hidden="true" className={className} fill="none">
        <path d="M44 8 Q 50 0, 56 8 L 56 22 Q 50 18, 44 22 Z" fill="#5E6B35" />
        <path d="M36 12 Q 44 4, 50 12 L 50 26 Q 44 22, 36 26 Z" fill="#5E6B35" />
        <path d="M50 12 Q 58 4, 64 12 L 64 26 Q 58 22, 50 26 Z" fill="#5E6B35" />
        <ellipse cx="50" cy="78" rx="38" ry="48" fill="#B22230" />
        <ellipse cx="62" cy="78" rx="28" ry="42" fill="#8A1623" opacity="0.55" />
        <ellipse cx="36" cy="62" rx="10" ry="20" fill="#DD4A22" opacity="0.55" />
      </svg>
    );
  }
  if (variant === 'leaf') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className={className} fill="none">
        <path
          d="M50 95 Q 25 70, 22 50 Q 28 25, 50 22 Q 72 25, 78 50 Q 75 70, 50 95 Z"
          fill="#5E6B35"
        />
        <path d="M50 95 L 50 22" stroke="#261321" strokeWidth="1.2" opacity="0.4" />
      </svg>
    );
  }
  // fig branch
  return (
    <svg viewBox="0 0 240 80" aria-hidden="true" className={className} fill="none">
      <path
        d="M10 60 Q 60 30, 120 50 Q 180 68, 230 38"
        stroke="#5E6B35"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M50 50 Q 40 30, 58 22 Q 72 32, 62 52 Z" fill="#5E6B35" opacity="0.85" />
      <path d="M105 56 Q 100 32, 118 28 Q 132 40, 120 60 Z" fill="#5E6B35" opacity="0.85" />
      <path d="M180 50 Q 178 28, 198 26 Q 210 40, 196 58 Z" fill="#5E6B35" opacity="0.85" />
      <ellipse cx="80"  cy="58" rx="6" ry="7" fill="#8A1623" />
      <ellipse cx="150" cy="60" rx="5" ry="6" fill="#8A1623" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// BorderLanguage — ornamental aubergine border (section divider)
// ─────────────────────────────────────────────────────────────
export function BorderLanguage({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 400 14"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={`h-3.5 w-full ${className}`}
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <g key={i} transform={`translate(${i * 20} 0)`}>
          <circle cx="6" cy="7" r="1.6" fill="#3A1E2F" opacity="0.55" />
          <path d="M10 7 L 18 7" stroke="#3A1E2F" strokeWidth="0.9" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Swoosh — handwritten saffron underline (used under one word)
// ─────────────────────────────────────────────────────────────
export function Swoosh({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 200 30"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M3 21 Q 32 4, 78 18 Q 118 28, 158 12 Q 178 6, 197 14"
        fill="none"
        stroke="#E5A23A"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={460}
        strokeDashoffset={460}
        className="animate-draw"
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Stamp — postage-stamp accent with scalloped/perforated edges
// ─────────────────────────────────────────────────────────────
export function Stamp({
  topLine,
  bottomLine,
  className = '',
  rotate = -7,
}: {
  topLine: string;
  bottomLine: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={`stamp flex aspect-[4/5] w-[132px] flex-col items-center justify-between bg-pomegranate p-3 text-center text-warm-cream shadow-[0_14px_28px_-12px_rgba(38,19,33,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:rotate-[-3deg] hover:translate-y-[-3px] ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <div className="font-mono text-[0.52rem] leading-[1.5] tracking-widest uppercase opacity-90">
        {topLine.split(/\s/).map((w, i) => (
          <span key={i} className="block">
            {w}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 50 50" className="h-10 w-10" fill="none">
        <path d="M22 4 Q 25 1, 28 4 L 28 11 Q 25 9, 22 11 Z" fill="#F2E6C9" />
        <path d="M18 7 Q 21 3, 24 7 L 24 13 Q 21 11, 18 13 Z" fill="#F2E6C9" />
        <path d="M26 7 Q 29 3, 32 7 L 32 13 Q 29 11, 26 13 Z" fill="#F2E6C9" />
        <ellipse cx="25" cy="30" rx="14" ry="16" stroke="#F2E6C9" strokeWidth={1.4} />
        {[[20, 26], [25, 24], [30, 26], [22, 32], [28, 32], [25, 38]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={1.4} fill="#F2E6C9" />
        ))}
      </svg>
      <div className="font-display text-2xl italic leading-none">{bottomLine}</div>
    </div>
  );
}
