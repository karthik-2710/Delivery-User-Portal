/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#a855f7', // Purple 500
          dark: '#7e22ce',    // Purple 700
          light: '#c084fc',   // Purple 400
          glow: '#d8b4fe',    // Purple 300
        },
        secondary: {
          DEFAULT: '#d946ef', // Fuchsia 500
          dark: '#a21caf',    // Fuchsia 700
          light: '#e879f9',   // Fuchsia 400
        },
        surface: {
          light: '#18181b',   // Zinc 900 (Use as card bg in dark mode)
          dark: '#09090b',    // Zinc 950 (Main bg)
          card: 'rgba(24, 24, 27, 0.8)',
          cardDark: 'rgba(9, 9, 11, 0.9)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 10px #a855f7' },
          '50%': { opacity: '0.7', boxShadow: '0 0 20px #c084fc' },
        }
      }
    },
  },
  plugins: [],
}
