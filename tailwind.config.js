/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./Components/**/*.{js,ts,jsx,tsx}",
    "./Pages/**/*.{js,ts,jsx,tsx}",
    "./Layout.jsx"
  ],
  theme: {
    extend: {
      colors: {
        'army-green': '#2d5016',
        'army-gold': '#d4a574',
        'army-brown': '#8b4513',
        'mountain-blue': '#4a90a4',
      }
    },
  },
  plugins: [],
}
