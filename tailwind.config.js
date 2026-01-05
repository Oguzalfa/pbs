/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f4f8',
          100: '#d1e9f1',
          200: '#a3d3e3',
          300: '#75bdd5',
          400: '#47a7c7',
          500: '#1a91b9', // Ana mavi - Levent Hastanesi
          600: '#157494',
          700: '#10576f',
          800: '#0b3a4a',
          900: '#061d25',
        },
        secondary: {
          50: '#f0f9f6',
          100: '#e1f3ed',
          200: '#c3e7db',
          300: '#a5dbc9',
          400: '#87cfb7',
          500: '#69c3a5', // Yeşil ton
          600: '#549c84',
          700: '#3f7563',
          800: '#2a4e42',
          900: '#152721',
        },
        accent: {
          50: '#fff5f0',
          100: '#ffebe1',
          200: '#ffd7c3',
          300: '#ffc3a5',
          400: '#ffaf87',
          500: '#ff9b69', // Turuncu vurgu
          600: '#cc7c54',
          700: '#995d3f',
          800: '#663e2a',
          900: '#331f15',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}



