import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: 'var(--brand-blue)', light: 'var(--brand-light)', white: 'var(--brand-white)' },
        ink: 'var(--ink)', navy: 'var(--navy)', pearl: 'var(--pearl)', ice: 'var(--ice)',
      },
      fontFamily: { display: ['var(--display)'], sans: ['var(--body)'] },
      borderRadius: { card: 'var(--radius-card)', panel: 'var(--radius-panel)' },
      maxWidth: { shell: 'var(--page-width)' },
    },
  },
  plugins: [],
} satisfies Config;
