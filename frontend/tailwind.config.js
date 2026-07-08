/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          500: '#3366cc',
          600: '#2952a3',
          700: '#1f3d7a'
        }
      }
    }
  },
  plugins: []
}
