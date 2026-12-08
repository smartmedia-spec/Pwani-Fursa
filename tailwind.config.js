/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: { 50: '#effaff', 100: '#dff4ff', 600: '#087eae', 700: '#075985', 800: '#0c4a6e' },
        coral: { 500: '#f28c45', 600: '#df7130' },
      },
    },
  },
  plugins: [],
}