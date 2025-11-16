/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0a0e1a',
        'bg-elevated': '#141824',
        'bg-card': '#1a1f2e',
        'accent-primary': '#ff9f43',
        'accent-safe': '#26de81',
        'accent-caution': '#feca57',
        'accent-alert': '#ee5a6f',
        'text-primary': '#e4e9f2',
        'text-secondary': '#a5b4cb',
        'text-tertiary': '#6b7a94',
        'safety-excellent': '#26de81',
        'safety-good': '#a8e6cf',
        'safety-moderate': '#ffd93d',
        'safety-poor': '#ff9f43',
        'safety-critical': '#ee5a6f',
      },
      fontFamily: {
        'header': ['Space Grotesk', 'sans-serif'],
        'body': ['IBM Plex Sans', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
