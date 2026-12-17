import type { Config } from 'tailwindcss';

/**
 * Prodlab palette. A lab notebook: off-white paper, graphite ink, one green
 * for progress and one violet for anything the AI does. Deliberately unlike
 * Operand's cream and ember so the two products never read as one.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#F7F7F3', raised: '#FFFFFF', sunk: '#EEEEE8' },
        graphite: { DEFAULT: '#14161A', soft: '#3A3E46', mute: '#6B707A', line: '#D9DAD3' },
        lab: { DEFAULT: '#127A55', bright: '#1FA673', wash: '#E3F2EB' },
        signal: { DEFAULT: '#4F46C8', wash: '#ECEBFB' },
        caution: { DEFAULT: '#A85F00', wash: '#FBF0DF' }
      },
      fontFamily: {
        sans: ['"Inter Tight Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace']
      },
      maxWidth: { page: '72rem', prose: '42rem' }
    }
  },
  plugins: []
};
export default config;
