/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zenkai: {
          dark: '#0B1120',      // Deepest background
          primary: '#0F172A',   // Main card/section background
          accent: '#0D9488',    // Dark Teal (Teal-600)
          highlight: '#2DD4BF', // Light Teal for hover/text (Teal-400)
          text: '#F8FAFC',      // Slate-50
          muted: '#94A3B8',     // Slate-400
          border: '#1E293B',    // Slate-800
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Ensure you import Inter in your CSS
        heading: ['Playfair Display', 'serif'], // Optional for that "Premium" feel
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}