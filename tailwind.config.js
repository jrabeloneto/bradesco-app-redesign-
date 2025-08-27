/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bradesco-red': {
          DEFAULT: '#CC092F',
          50: '#F8E6EA',
          100: '#F1CDD5',
          200: '#E6B3C0',
          300: '#DB99AB',
          400: '#D07F96',
          500: '#CC092F',
          600: '#A50726',
          700: '#7E051D',
          800: '#570314',
          900: '#30020B',
        },
        'bradesco-blue': '#0066CC',
        'bradesco-green': '#00AA44',
        'bradesco-orange': '#FF6600',
        'bradesco-gray': {
          DEFAULT: '#F5F5F5',
          dark: '#333333',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'mobile': '375px',
      },
      height: {
        'header': '60px',
        'bottom-nav': '70px',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
      }
    },
  },
  plugins: [],
}

