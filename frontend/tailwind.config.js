/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#08080A',
          card: '#121217',
          surface: '#181922',
          border: '#252733',
          input: '#0E0E14'
        },
        racing: {
          red: '#E10600',
          hover: '#FF1E16',
          dark: '#B00500',
          glow: 'rgba(225, 6, 0, 0.4)'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Outfit', 'sans-serif']
      },
      boxShadow: {
        'red-glow': '0 0 25px -5px rgba(225, 6, 0, 0.4)',
        'red-sm': '0 0 10px rgba(225, 6, 0, 0.3)',
        'card-elevated': '0 10px 30px -10px rgba(0, 0, 0, 0.7)'
      }
    },
  },
  plugins: [],
}
