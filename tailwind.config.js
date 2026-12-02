/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fce8', 100: '#e6f9cc', 200: '#cdf29d', 400: '#8ed63a',
          500: '#5cb31a', 600: '#3d8c0f', 700: '#2e6e0b', 800: '#1f4d08',
          900: '#0c1a06', 950: '#050a03',
        },
        accent: { 400: '#9AF514', 500: '#84d80c', 600: '#6bb30a' },
        wa: { 500: '#25D366', 600: '#1ebe5b', 700: '#128C7E' },
        aaral: { 300: '#c4fa6e', 400: '#9AF514', 500: '#84d80c', 900: '#0d1f05', 950: '#060f03' },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 10px 40px -10px rgba(154,245,20,.45)',
        card: '0 8px 30px -12px rgba(15,12,46,.18)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,.6)' },
          '100%': { boxShadow: '0 0 0 16px rgba(37,211,102,0)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};
