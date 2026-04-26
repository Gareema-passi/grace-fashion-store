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
        lotus: {
          pink: '#F6C1CC',
          rose: '#C97A8A',
          blush: '#F0A8B8',
          deep: '#A85C6E',
          light: '#FDE8ED',
          mist: '#FBF0F2',
        },
        ivory: {
          DEFAULT: '#FAF7F4',
          warm: '#F5EDE8',
          pure: '#FDFCFB',
        },
        charcoal: {
          DEFAULT: '#2E2E2E',
          light: '#555555',
          muted: '#888888',
        },
        gold: '#C9A96E',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        jost: ['var(--font-jost)', 'sans-serif'],
        playfair: ['var(--font-playfair)', 'serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-in-right': 'slideInRight 0.4s ease forwards',
        'slide-in-left': 'slideInLeft 0.4s ease forwards',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'petal-spin': 'petalSpin 20s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        petalSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      backgroundImage: {
        'lotus-gradient': 'linear-gradient(135deg, #FDE8ED 0%, #FAF7F4 50%, #F6C1CC 100%)',
        'rose-gradient': 'linear-gradient(135deg, #C97A8A 0%, #F6C1CC 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FAF7F4 0%, #FDE8ED 100%)',
        'hero-gradient': 'linear-gradient(160deg, #FDE8ED 0%, #FAF7F4 40%, #F0A8B8 100%)',
      },
      boxShadow: {
        'lotus': '0 4px 30px rgba(201, 122, 138, 0.15)',
        'lotus-lg': '0 10px 60px rgba(201, 122, 138, 0.2)',
        'card': '0 2px 20px rgba(46, 46, 46, 0.08)',
        'card-hover': '0 8px 40px rgba(201, 122, 138, 0.25)',
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
}
export default config
