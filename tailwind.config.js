/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Space theme - Night mode colors
        'night-bg': '#030014',
        'night-bg-light': '#0f0a2e',
        'night-card': 'rgba(15, 10, 46, 0.8)',
        'space-bg': '#030014',

        // Day mode colors (deprecated, kept for compatibility)
        'day-bg': '#1e1b4b',
        'day-bg-light': '#312e81',
        'day-card': 'rgba(49, 46, 129, 0.85)',

        // Primary (purple - cosmic theme)
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },

        // Secondary (blue - nebula)
        nebula: {
          light: '#93c5fd',
          DEFAULT: '#3b82f6',
          dark: '#1e40af',
        },

        // Accent (pink - stellar)
        stellar: {
          light: '#f9a8d4',
          DEFAULT: '#ec4899',
          dark: '#db2777',
        },

        // Cosmic purples
        cosmic: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        display: ['var(--font-neon)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'shooting-star': 'shootingStar 1.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 0.3 },
          '50%': { opacity: 1 },
        },
        shootingStar: {
          '0%': { transform: 'translateX(0) translateY(0)', opacity: 0 },
          '10%': { opacity: 1 },
          '100%': { transform: 'translateX(200px) translateY(100px)', opacity: 0 },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-purple': 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 50%, #c4b5fd 100%)',
        'gradient-cosmic': 'linear-gradient(135deg, #6b21a8 0%, #9333ea 50%, #c084fc 100%)',
      },
    },
  },
  plugins: [],
}
