/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'status-healthy': '#10B981',
        'status-warning': '#F59E0B',
        'status-failed': '#EF4444',
        'primary': '#3B82F6'
      }
    },
  },
  plugins: [],
}