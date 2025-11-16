import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e1effe',
          200: '#c3defd',
          300: '#a6cefb',
          400: '#69aef8',
          500: '#2b8df5',
          600: '#2476cc',
          700: '#1d5ea3',
          800: '#16477a',
          900: '#0f3051',
        },
      },
      boxShadow: {
        card: '0 10px 25px rgba(0,0,0,0.12)'
      }
    },
  },
  plugins: [],
};

export default config;
