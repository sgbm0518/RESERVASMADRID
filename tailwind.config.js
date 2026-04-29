/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          DEFAULT: '#001F3F',
          dark: '#00152B',
          light: '#002E5D',
        },
        'orange-cta': {
          DEFAULT: '#FF851B',
          hover: '#FF7400',
        },
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
