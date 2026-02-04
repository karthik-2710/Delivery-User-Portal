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
          DEFAULT: '#C1272D', // Delhivery Red
          dark: '#8B1A1E',
          light: '#FF4D53'
        },
        secondary: {
          DEFAULT: '#1F2937',
          light: '#374151'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
