/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0fdf7',
          100: '#dcfcee',
          200: '#bbf7dc',
          300: '#86efbf',
          400: '#4ade9d',
          500: '#24a872',
          600: '#1a9463',
          700: '#157a52',
          800: '#116142',
          900: '#0e4f36',
          950: '#052e16',
        },
      },
      fontFamily: {
        sans:    ['"DM Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
