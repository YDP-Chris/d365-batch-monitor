/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // PulseWatch Brand Colors
        'primary': '#1E40AF', // Trust Blue
        'primary-hover': '#1D4ED8',
        'success': '#059669', // Healthy Pulse Green
        'warning': '#D97706', // Alert Gold
        'error': '#DC2626', // Urgent Red
        'charcoal': '#1F2937', // Rich Charcoal
        'soft-gray': '#6B7280', // Soft Gray
        'light-bg': '#F9FAFB', // Light Background

        // Status Colors (maintain existing functionality)
        'status-healthy': '#059669',
        'status-warning': '#D97706',
        'status-failed': '#DC2626'
      }
    },
  },
  plugins: [],
}