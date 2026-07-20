export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f4f8ff',
          100: '#dfeeff',
          500: '#2563eb',
          600: '#1d4ed8',
        },
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(37, 99, 235, 0.35)',
      },
    },
  },
  plugins: [],
};
