/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#05070D',
        cyan: { DEFAULT: '#00D9FF' },
        violet: { DEFAULT: '#7C3AED' },
      },
    },
  },
  plugins: [],
}