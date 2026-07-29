/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sage': '#7FAE9A',
        'sage-light': '#A8C9BB',
        'sage-dark': '#5A8A74',
        'teal': '#2F5D62',
        'teal-light': '#3D7A80',
        'teal-dark': '#1E3D40',
        'ivory': '#FAFAF7',
        'ivory-dark': '#F0F0E8',
        'charcoal': '#222831',
        'charcoal-light': '#393E46',
        'rose': '#C96B7C',
        'rose-light': '#D98A97',
        'rose-dark': '#A85466',
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'var(--font-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-manrope)', 'var(--font-jakarta)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'sage-gradient': 'linear-gradient(135deg, #7FAE9A 0%, #2F5D62 100%)',
        'ivory-gradient': 'linear-gradient(135deg, #FAFAF7 0%, #F0F0E8 100%)',
        'teal-gradient': 'linear-gradient(135deg, #2F5D62 0%, #1E3D40 100%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(47,93,98,0.95) 0%, rgba(34,40,49,0.98) 100%)',
        'luxury-gradient': 'linear-gradient(160deg, #2F5D62 0%, #222831 50%, #1E3D40 100%)',
        'rose-gradient': 'linear-gradient(135deg, #C96B7C 0%, #A85466 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 2s infinite',
        'float-slow': 'float 10s ease-in-out 1s infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'count-up': 'countUp 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        countUp: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(31, 38, 135, 0.15)',
        'glass-hover': '0 16px 48px rgba(31, 38, 135, 0.25)',
        'luxury': '0 25px 50px -12px rgba(34, 40, 49, 0.35)',
        'luxury-hover': '0 35px 60px -15px rgba(34, 40, 49, 0.45)',
        'teal': '0 20px 40px rgba(47, 93, 98, 0.3)',
        'rose': '0 20px 40px rgba(201, 107, 124, 0.3)',
        'sage': '0 20px 40px rgba(127, 174, 154, 0.3)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '104': '26rem',
        '112': '28rem',
        '128': '32rem',
        '144': '36rem',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
    },
  },
  plugins: [],
};
