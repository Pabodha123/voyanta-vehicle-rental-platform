
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          dark: '#0F172A',
          medium: '#1B2B4B',
          card: '#162038',
        },
        accent: {
          blue: '#3B82F6',
          light: '#3B82F6',
        },
        silver: {
          DEFAULT: '#94A3B8',
          light: '#CBD5E1',
        },
        gold: {
          DEFAULT: '#F59E0B',
        },
        status: {
          success: '#10B981',
          error: '#EF4444',
          warning: '#F59E0B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 35px rgba(59, 130, 246, 0.35)',
        luxury: '0 24px 80px rgba(2, 6, 23, 0.35)',
      },
    },
  },
  plugins: [],
}
