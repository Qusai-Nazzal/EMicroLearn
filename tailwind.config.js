/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,js,mjs}',
    './tools/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0076A8',
          'blue-700': '#00527A',
          cyan: '#36C4DF',
          'cyan-600': '#1FA9C4',
          pink: '#E953A0',
          'pink-strong': '#CE3B81',
          'pink-deep': '#A82A6B',
          navy: '#10243D',
          'navy-800': '#0B1A2D',
          soft: '#F4F8FC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'Cairo', 'system-ui', 'sans-serif'],
        'arabic-display': ['Cairo', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 40px -24px rgba(16, 36, 61, 0.28)',
        card: '0 24px 60px -30px rgba(16, 36, 61, 0.35)',
        float: '0 30px 80px -40px rgba(0, 118, 168, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      screens: {
        xs: '390px',
      },
      maxWidth: {
        '8xl': '90rem',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
        screens: {
          '2xl': '1440px',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0076A8 0%, #36C4DF 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(0,118,168,0.10) 0%, rgba(54,196,223,0.12) 50%, rgba(233,83,160,0.10) 100%)',
        'navy-gradient':
          'linear-gradient(135deg, #10243D 0%, #0B1A2D 60%, #0076A8 140%)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .3s ease-out both',
        'fade-in-up': 'fade-in-up .45s ease-out both',
        'slide-down': 'slide-down .2s ease-out both',
        'scale-in': 'scale-in .2s ease-out both',
      },
    },
  },
  plugins: [],
};
