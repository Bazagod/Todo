/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        mist: '#f5f7fb',
        ink: '#0c1222',
        brand: {
          50: '#eef6ff',
          100: '#d9ebff',
          400: '#5aa3ff',
          500: '#2b7fff',
          600: '#1a6fee',
          700: '#1357cc',
        },
      },
      boxShadow: {
        card: '0 4px 6px -1px rgb(12 18 34 / 0.06), 0 16px 32px -12px rgb(12 18 34 / 0.1)',
      },
      animation: {
        'slow-pulse': 'slow-pulse 8s ease-in-out infinite',
      },
      keyframes: {
        'slow-pulse': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
}
