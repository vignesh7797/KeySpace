/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'primary-dark': '#043873',
        'primary': '#4F9CF9',
        'secondary': '#FFE492',
        'info': '#A7CEFC',
        'dark': '#212529',
      },
    },
  },
  plugins: [],
}
