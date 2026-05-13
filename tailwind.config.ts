import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0d0d15',
        surface: '#13131b',
        primary: '#c0c1ff',
        secondary: '#4edea3',
        'on-primary': '#1000a9',
        'on-surface-variant': '#c7c4d7',
        'surface-container': '#1f1f27',
        'surface-container-high': '#292932'
      },
      fontFamily: {
        body: ['var(--font-inter)', 'Inter', 'sans-serif'],
        code: ['var(--font-space)', 'Space Grotesk', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 60px rgba(99, 102, 241, 0.18)'
      }
    }
  },
  plugins: []
}
export default config
