/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        best: {
          navy: '#12315C',    // Primary
          gold: '#F2B705',    // Accent/CTA
          white: '#FFFFFF',   // Cards
          bg: '#F1F3F6',      // Background
          text: '#1F2A44',    // Dark Text
        }
      }
    },
  },
  plugins: [],
}