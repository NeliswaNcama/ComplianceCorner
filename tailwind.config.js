/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        absa: {
          red: '#A6192E',
          'red-bright': '#DD0031',
          orange: '#FF6B35',
          gold: '#FFB81C',
        },
        status: {
          success: '#00A651',
          warning: '#FFB81C',
          error: '#DD0031',
        },
      },
      boxShadow: {
        'absa': '0 2px 4px rgba(166, 25, 46, 0.1)',
      },
    },
  },
  plugins: [],
}
