// tailwind.config.js
import typography from '@tailwindcss/typography';

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      boxShadow: {
        card: '0 10px 35px rgba(2, 6, 23, 0.10)',
        soft: '0 8px 30px rgba(99, 102, 241, 0.18)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [typography],
};
