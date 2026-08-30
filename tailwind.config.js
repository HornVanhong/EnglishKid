/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        khmer: ['"Kantumruy Pro"', '"Noto Sans Khmer"', 'sans-serif'],
        english: ['"Fredoka"', 'sans-serif'],
      },
      colors: {
        kid: {
          blue: {
            light: '#E0F2FE',
            DEFAULT: '#0284C7',
            dark: '#0369A1',
          },
          yellow: {
            light: '#FEF08A',
            DEFAULT: '#F59E0B',
            dark: '#D97706',
          },
          pink: {
            light: '#FCE7F3',
            DEFAULT: '#EC4899',
            dark: '#DB2777',
          },
          purple: {
            light: '#F3E8FF',
            DEFAULT: '#8B5CF6',
            dark: '#7C3AED',
          },
          green: {
            light: '#DCFCE7',
            DEFAULT: '#10B981',
            dark: '#059669',
          },
          orange: {
            light: '#FFEDD5',
            DEFAULT: '#F97316',
            dark: '#EA580C',
          },
          cyan: {
            light: '#CFFAFE',
            DEFAULT: '#06B6D4',
            dark: '#0891B2',
          },
          indigo: {
            light: '#E0E7FF',
            DEFAULT: '#6366F1',
            dark: '#4F46E5',
          },
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'bouncy': '0 8px 0px 0px rgba(0, 0, 0, 0.12)',
        'bouncy-sm': '0 4px 0px 0px rgba(0, 0, 0, 0.1)',
        'bouncy-lg': '0 12px 0px 0px rgba(0, 0, 0, 0.15)',
        'bouncy-yellow': '0 6px 0px 0px #D97706',
        'bouncy-blue': '0 6px 0px 0px #0369A1',
        'bouncy-green': '0 6px 0px 0px #059669',
        'bouncy-pink': '0 6px 0px 0px #DB2777',
        'bouncy-purple': '0 6px 0px 0px #7C3AED',
        'bouncy-orange': '0 6px 0px 0px #EA580C',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '70%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pop': 'pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'bounce-slow': 'bounce 2s infinite',
        'shimmer': 'shimmer 2.5s infinite',
      }
    },
  },
  plugins: [],
}
