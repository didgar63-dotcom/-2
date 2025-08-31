/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: "#FFD700",
          dark: "#0D0D0D",
          rose: "#FF007F"
        }
      }
    }
  },
  plugins: []
}