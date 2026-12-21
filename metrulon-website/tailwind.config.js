/** Tailwind v4 reads this through `@config` in src/app/globals.css. */
const config = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0A2E73', deep: '#061A44' },
        royal: '#1F5FD1',
        steel: { DEFAULT: '#B8BEC7', light: '#E9EDF2' },
        gunmetal: '#4A4F57',
        molten: { DEFAULT: '#F28C28', dark: '#D9741A' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Oswald', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
}

export default config
