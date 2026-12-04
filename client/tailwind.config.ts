import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      maxWidth: {
        content: '1200px',
      },
      colors: {
        surface: 'var(--surface)',
        'surface-solid': 'var(--surface-solid)',
        'surface-elevated': 'var(--surface-elevated)',
        'border-glass': 'var(--border)',
        'border-subtle': 'var(--border-subtle)',
        ink: 'var(--text)',
        'ink-muted': 'var(--text-muted)',
        primary: {
          DEFAULT: 'var(--primary-strong)',
          soft: 'var(--primary)',
          hover: 'var(--primary-hover)',
          foreground: 'var(--primary-foreground)',
        },
        mint: 'var(--accent-mint)',
        sky: 'var(--accent-sky)',
        sos: {
          DEFAULT: 'var(--sos)',
          bright: 'var(--sos-bright)',
          hover: 'var(--sos-hover)',
          foreground: 'var(--sos-foreground)',
        },
        success: 'var(--success)',
        warning: 'var(--warning)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        button: 'var(--radius-button)',
        chip: 'var(--radius-chip)',
      },
      boxShadow: {
        glass: 'var(--shadow-glass)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        heading: ['var(--font-heading)'],
      },
    },
  },
  plugins: [],
};

export default config;
