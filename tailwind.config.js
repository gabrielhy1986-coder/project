/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    // Esta línea es CRÍTICA para Vue
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'azul-personalizado': '#4394FF',
        'verde-personalizado': '#A9FFAC',
      },
        fontFamily: {
          'comic': ["Comic Relief", "system-ui"],
        'baloo': ["Baloo Thambi 2", "system-ui"], 
      },
    },
  },
  plugins: [],
}