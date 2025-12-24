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
          navy: '#12315C',    // The specific Navy from your brand
          gold: '#F2B705',    // The specific Gold/Yellow
          white: '#FFFFFF',
          bg: '#E2E8F0',      // A darker gray/blue for the background (not white)
          text: '#1F2A44',
        }
      }
    },
  },
  plugins: [],
}