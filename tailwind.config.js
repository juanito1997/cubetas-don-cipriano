/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cafe: {
          950: '#1A0A00',
          900: '#2C1200',
          800: '#3D1C00',
          700: '#5A2D0A',
          600: '#7A3E12',
          500: '#9B5523',
          400: '#B87A45',
          300: '#CFA070',
          200: '#DEBC9A',
          100: '#EDD8BE',
        },
        crema: {
          50:  '#FFFEF9',
          100: '#FFF9F0',
          200: '#FFF2DC',
          300: '#F5E6C8',
          400: '#E8D5B0',
          500: '#D4B896',
        },
      },
    },
  },
  plugins: [],
};
