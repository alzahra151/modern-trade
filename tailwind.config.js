/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          600:"#1F7BA5",
          800: "#13678B",
          900: "#0F4F6A",
        },
        teal: {
          500:"#45C4AF"
        }
      },
    },
  },
  plugins: [],
}

