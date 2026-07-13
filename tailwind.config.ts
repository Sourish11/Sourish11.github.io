import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        term: {
          bg: '#000000',
          primary: 'rgb(var(--term-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--term-secondary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--term-border-rgb) / <alpha-value>)',
          border: 'rgb(var(--term-border-rgb) / <alpha-value>)',
          error: '#ff3333',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: {
        none: '0', sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '0',
      },
      keyframes: {
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
