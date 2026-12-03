/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E3A8A',    // Royal Blue
          lightBlue: '#3B82F6',// Bright accent blue
          navy: '#0F172A',     // Deep Slate Navy
          red: '#DC2626',      // Exide Red
          darkRed: '#B91C1C',  // Darker Red accent
          yellow: '#F59E0B',   // Dealer Gold/Yellow
          grayBg: '#F8FAFC',   // Clean background
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif']
      }
    },
  },
  plugins: [],
}
