import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#12151A',
          soft: '#2A3038',
          mute: '#5C6570',
        },
        mist: {
          DEFAULT: '#F3F1EC',
          deep: '#E8E4DB',
          haze: '#E7EEF2',
        },
        teal: {
          DEFAULT: '#0F766E',
          soft: '#14B8A6',
          deep: '#115E59',
        },
        copper: {
          DEFAULT: '#B45309',
          soft: '#D97706',
        },
        // Keep legacy keys mapped so older pages don't break mid-migration
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#0F766E',
          600: '#0d9488',
          700: '#115E59',
          800: '#134e4a',
          900: '#042f2e',
        },
        neon: {
          blue: '#0F766E',
          purple: '#115E59',
          cyan: '#14B8A6',
          pink: '#B45309',
        },
        dark: {
          bg: '#F3F1EC',
          surface: '#FFFFFF',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'mist-glow':
          'radial-gradient(ellipse at 20% 0%, rgba(15,118,110,0.12), transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(180,83,9,0.08), transparent 45%), linear-gradient(180deg, #F3F1EC 0%, #E7EEF2 100%)',
      },
      animation: {
        'ken-burns': 'kenBurns 14s ease-in-out infinite alternate',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) both',
      },
      keyframes: {
        kenBurns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.06) translate(-1.5%, -1%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
