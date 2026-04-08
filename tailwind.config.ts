import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      colors: {
        paper: {
          50: '#fdfcf7',
          100: '#f9f6ed',
          200: '#f0ead8',
          300: '#e4d9c0',
        },
        ink: {
          900: '#1a1208',
          800: '#2d2010',
          700: '#3f2e18',
          600: '#5c4424',
        },
        accent: {
          blue: '#1e6fa8',
          'blue-light': '#3d9bd1',
          gold: '#c9973a',
          'gold-light': '#e8b84b',
          red: '#c0392b',
          teal: '#1a7a6e',
        },
      },
      boxShadow: {
        calendar: '0 20px 60px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.10)',
        'calendar-hover': '0 28px 80px rgba(0,0,0,0.22), 0 8px 20px rgba(0,0,0,0.12)',
        'day-selected': '0 2px 8px rgba(30,111,168,0.35)',
        'spiral': 'inset 0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(255,255,255,0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-in-left': 'slideInLeft 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
        'slide-in-right': 'slideInRight 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
        'slide-in-up': 'slideInUp 0.4s cubic-bezier(0.22,1,0.36,1) forwards',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.22,1,0.36,1) forwards',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        'flip-page': 'flipPage 0.6s cubic-bezier(0.645, 0.045, 0.355, 1.000) forwards',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideInLeft: { from: { opacity: '0', transform: 'translateX(-24px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideInRight: { from: { opacity: '0', transform: 'translateX(24px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideInUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { from: { opacity: '0', transform: 'scale(0.88)' }, to: { opacity: '1', transform: 'scale(1)' } },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        flipPage: {
          '0%': { transform: 'rotateX(0deg)', transformOrigin: 'top center' },
          '50%': { transform: 'rotateX(-90deg)', transformOrigin: 'top center' },
          '100%': { transform: 'rotateX(0deg)', transformOrigin: 'top center' },
        },
      },
      backgroundImage: {
        'paper-texture': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
export default config
