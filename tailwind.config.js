/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#2B123A',
          light: '#3E1C54',
          mid: '#251033',
          dark: '#2B123A',
          deep: '#1F0C2B',
        },
        gold: {
          DEFAULT: '#D8B45A',
          light: '#E8CB7D',
          soft: '#F4E5BE',
          dark: '#8C6A1A',
        },
        cream: {
          DEFAULT: '#FFF8EF',
          warm: '#FAF0E2',
          border: '#EBDDCB',
        },
        charcoal: {
          DEFAULT: '#403747',
          soft: '#5C5165',
          light: '#74687E',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 22px 52px -16px rgba(43, 18, 58, 0.28)',
        card: '0 8px 30px -12px rgba(43, 18, 58, 0.09), 0 1px 2px rgba(43, 18, 58, 0.04)',
        'card-hover': '0 20px 44px -14px rgba(43, 18, 58, 0.18), 0 2px 6px rgba(216, 180, 90, 0.12)',
        gold: '0 10px 26px -8px rgba(216, 180, 90, 0.5)',
        'gold-hover': '0 14px 32px -8px rgba(216, 180, 90, 0.62)',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #240E32 0%, #2B123A 55%, #3B1950 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C7A043 0%, #D8B45A 48%, #E9CD82 100%)',
        'royal-radial': 'radial-gradient(circle at 75% 30%, rgba(216, 180, 90, 0.16), transparent 48%), radial-gradient(circle at 18% 82%, rgba(62, 28, 84, 0.55), transparent 55%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.65s ease-out forwards',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
