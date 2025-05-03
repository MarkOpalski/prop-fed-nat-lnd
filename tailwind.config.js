/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#b68400',
          light: '#d49a00',
          dark: '#996e00',
        },
        secondary: {
          DEFAULT: '#53575a',
          light: '#6b6f73',
          dark: '#3b3e40',
        },
        accent: {
          DEFAULT: '#e3dacc',
          light: '#ece5db',
          dark: '#d6c9b6',
        },
        background: {
          DEFAULT: '#faf9f5',
          alt: '#f5f4ed',
        },
        success: {
          DEFAULT: '#10B981',
          light: '#34D399',
          dark: '#059669',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#F87171',
          dark: '#DC2626',
        },
      },
      fontFamily: {
        sans: [
          '"Inter"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      spacing: {
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'soft': '0 10px 25px -3px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};