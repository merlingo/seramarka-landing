/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'white': {
          DEFAULT: '#FFFFFF',
          100: '#333333',
          200: '#666666',
          300: '#999999',
          400: '#cccccc',
          500: '#ffffff',
          600: '#ffffff',
          700: '#ffffff',
          800: '#ffffff',
          900: '#ffffff'
        },
        'midnight_blue': {
          DEFAULT: '#0E1672',
          100: '#030417',
          200: '#06092d',
          300: '#080d44',
          400: '#0b125b',
          500: '#0e1672',
          600: '#1624b6',
          700: '#3342e6',
          800: '#7781ee',
          900: '#bbc0f7'
        },
        'space_cadet': {
          DEFAULT: '#2C2F42',
          100: '#090a0d',
          200: '#12131b',
          300: '#1b1d28',
          400: '#242636',
          500: '#2c2f42',
          600: '#4d5273',
          700: '#7076a0',
          800: '#a0a4bf',
          900: '#cfd1df'
        },
        'periwinkle': {
          DEFAULT: '#C0C3DC',
          100: '#1d2035',
          200: '#3b3f6b',
          300: '#585fa0',
          400: '#8b90bf',
          500: '#c0c3dc',
          600: '#cdcfe3',
          700: '#d9dbea',
          800: '#e6e7f1',
          900: '#f2f3f8'
        },
        'jet': {
          DEFAULT: '#2A2A2A',
          100: '#080808',
          200: '#101010',
          300: '#181818',
          400: '#212121',
          500: '#2a2a2a',
          600: '#545454',
          700: '#7e7e7e',
          800: '#a9a9a9',
          900: '#d4d4d4'
        }
      }
    },
  },
  plugins: [],
};
