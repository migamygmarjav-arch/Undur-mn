/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        violet: {
          50: '#F4F2FF',
          100: '#EAE5FF',
          200: '#D3C9FF',
          300: '#B7A4FF',
          400: '#9678FF',
          500: '#7B5CF0',
          600: '#6544DB',
          700: '#5335B5',
          800: '#402A87',
          900: '#2C1D5E',
        },
        sky: {
          50: '#EFF6FF',
          100: '#DCEBFF',
          200: '#B9D6FF',
          300: '#8FBCFF',
          400: '#5D9BFF',
          500: '#3D7CF7',
          600: '#2C60D9',
          700: '#2249AC',
        },
        ink: {
          900: '#160F2B',
          800: '#221A3D',
          700: '#332A4D',
          500: '#5B5372',
          400: '#7A7290',
          300: '#9691A8',
          100: '#E7E4F0',
        },
        mint: {
          400: '#3FD08C',
          500: '#26B876',
        },
        amber: {
          400: '#FFB74A',
          500: '#F79A1E',
        },
        coral: {
          400: '#FF7A88',
          500: '#F4586A',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.75rem',
        xl3: '2.25rem',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(44, 29, 94, 0.06), 0 12px 32px -12px rgba(44, 29, 94, 0.12)',
        card: '0 1px 2px rgba(22, 15, 43, 0.04), 0 16px 40px -16px rgba(44, 29, 94, 0.18)',
        glow: '0 0 0 1px rgba(123, 92, 240, 0.08), 0 20px 48px -12px rgba(123, 92, 240, 0.35)',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #7B5CF0 0%, #3D7CF7 100%)',
        'grad-soft': 'linear-gradient(180deg, #F4F2FF 0%, #FFFFFF 100%)',
        'grad-mesh': 'radial-gradient(60% 60% at 15% 10%, rgba(123,92,240,0.14) 0%, rgba(123,92,240,0) 100%), radial-gradient(50% 50% at 90% 20%, rgba(61,124,247,0.14) 0%, rgba(61,124,247,0) 100%)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ring: {
          '0%': { strokeDashoffset: 'var(--ring-from)' },
          '100%': { strokeDashoffset: 'var(--ring-to)' },
        },
      },
      animation: {
        rise: 'rise 0.6s cubic-bezier(0.16,1,0.3,1) both',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
