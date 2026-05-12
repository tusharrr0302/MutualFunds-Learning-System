/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['"Fredoka One"', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      },
      colors: {
        cream: '#FFF8EE',
        warmBeige: '#FDF3E7',
        orange: {
          warm: '#FF6B35',
          light: '#FFB347',
          pale: '#FFE0C8',
        },
        green: {
          play: '#4CAF50',
          mint: '#A8E063',
          pale: '#E8F5E9',
        },
        yellow: {
          play: '#FFD700',
          pale: '#FFFDE7',
        },
        purple: {
          play: '#7C3AED',
          light: '#DDD6FE',
        },
        blue: {
          play: '#3B82F6',
          sky: '#BAE6FD',
        },
        red: {
          crash: '#EF4444',
          light: '#FEE2E2',
        },
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shake': 'shake 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
      },
    },
  },
  plugins: [],
}
