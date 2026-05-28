/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wc: {
          bg: '#030712',
          surface: '#0B1120',
          card: '#111827',
          border: '#263244',
          accent: '#16ff84',
          text: '#F8FAFC',
          muted: '#94A3B8',
          live: '#22C55E',
        },
      },
      boxShadow: {
        premium: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
