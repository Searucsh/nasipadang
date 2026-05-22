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
          red: '#C82A2A',      // Cabe merah matang
          green: '#2E6B3E',    // Hijau daun singkong
          yellow: '#FFB300',   // Kuning telur
          brown: '#3B1F12',    // Coklat rendang
          cream: '#FAF6F0',    // Warm off-white
          dark: '#1A120B',     // Near black
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
        handwritten: ['"Gochi Hand"', 'cursive'], // Perfect for handwritten Gen-Z reviews and doodles
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px #1A120B',
        'neo-lg': '8px 8px 0px 0px #1A120B',
        'neo-yellow': '4px 4px 0px 0px #FFB300',
        'neo-red': '4px 4px 0px 0px #C82A2A',
        'neo-green': '4px 4px 0px 0px #2E6B3E',
      }
    },
  },
  plugins: [],
}
