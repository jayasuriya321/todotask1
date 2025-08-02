/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // update paths as per your project structure
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Jost"', 'sans-serif'],
      }
    }
  },
  plugins: []
}
