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
          50: '#e6f3ff',
          100: '#bddeff',
          200: '#7dd0f0',
          500: '#009CDE',
          600: '#0085AD',
          700: '#006da0',
          800: '#003C71',
          900: '#002550',
        },
        secondary: '#315DAE',
      },
      fontFamily: {
        sans: ['Sarabun', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
