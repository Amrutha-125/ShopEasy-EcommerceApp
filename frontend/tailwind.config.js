/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['ui-sans-serif', 'system-ui', 'Inter', 'sans-serif'] },
      boxShadow: { 'xl2': '0 20px 50px -10px rgba(0,0,0,0.2)' }
    },
  },
  plugins: [],
}
