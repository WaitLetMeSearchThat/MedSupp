/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'medical-blue': '#1e40af',
        'nurse-green': '#10b981',
        'patient-teal': '#0d9488',
      },
    },
  },
  plugins: [],
}