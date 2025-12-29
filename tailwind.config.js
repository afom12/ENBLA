/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#d1d1d1',
          300: '#b8bcbe', // Oyster Cap
          400: '#c3c6c8', // Velvet Gill
          500: '#8b5e3c', // Rustic Spore
          600: '#7a5233',
          700: '#6a462a',
          800: '#5a3a22',
          900: '#4a2e1a',
        },
        accent: {
          light: '#c3c6c8', // Velvet Gill
          base: '#e2a4a1', // Truffle Blush
          dark: '#d49491',
        },
        neutral: {
          cap: '#b8bcbe', // Oyster Cap
          gill: '#c3c6c8', // Velvet Gill
        },
        ethiopian: {
          gold: '#f59e0b',
          red: '#dc2626',
          green: '#16a34a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

