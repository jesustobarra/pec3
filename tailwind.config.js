/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.html',
    './src/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        craft: {
          primary: '#c46a4a',
          secondary: '#6f7a3e',
          accent: '#c2a67a',
          surface: '#f6efe3',
          text: '#3d2c23',
          muted: '#79695f',
          bg: '#efe3d3',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
}
