import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette names taken VERBATIM from the moodboard 2.jpeg
        aubergine:    { DEFAULT: '#3A1E2F', deep: '#261321' },
        pomegranate:  { DEFAULT: '#B22230', ink:  '#8A1623' },
        chilli:       '#DD4A22',
        cobalt:       { DEFAULT: '#1E3A77', deep: '#132456' },
        fig:          '#5E6B35',
        pistachio:    '#B5C68C',
        saffron:      { DEFAULT: '#E5A23A', ink:  '#B47B1F' },
        'dusty-rose': '#D89BA5',
        'warm-cream': { DEFAULT: '#F2E6C9', deep: '#E8DBB9' },
      },
      fontFamily: {
        // The three brand fonts (Editorial Serif / Human Sans / Handwritten
        // Accent) are licensed and supplied as woff2 files. Until they arrive,
        // the stack falls through to system fonts (Georgia / system-ui).
        // NEVER substitute Fraunces or other free Google Fonts here.
        display: ['var(--font-display)', 'Georgia', 'serif'],          // Editorial Serif
        sans:    ['var(--font-body)',    'system-ui', 'sans-serif'],   // Human Sans
        hand:    ['var(--font-hand)',    'Georgia', 'serif'],          // Handwritten Accent
      },
      letterSpacing: {
        eyebrow: '0.3em',
        widest:  '0.35em',
      },
      fontSize: {
        eyebrow: ['0.7rem',  { lineHeight: '1.5' }],
        caption: ['0.6rem',  { lineHeight: '1.5' }],
      },
      borderRadius: {
        arch: '50% 50% 6px 6px / 36% 36% 6px 6px',
      },
      keyframes: {
        rise: {
          '0%':   { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wordRise: {
          '0%':   { opacity: '0', transform: 'translateY(38px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        draw: {
          '0%':   { strokeDashoffset: '460' },
          '100%': { strokeDashoffset: '0' },
        },
        scroll: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        rise:     'rise 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        wordRise: 'wordRise 1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        draw:     'draw 1.6s cubic-bezier(0.65, 0, 0.35, 1) 1.1s forwards',
        scroll:   'scroll 48s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
