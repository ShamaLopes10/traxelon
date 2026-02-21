/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:     '#0d1f2d',
        teal:    '#1a8c82',
        'teal-lt': '#22b5a8',
        ice:     '#e8f5f4',
        muted:   '#5c7a85',
      },
      fontFamily: {
        syne:   ['Syne', 'sans-serif'],
        dm:     ['DM Sans', 'sans-serif'],
        mono:   ['"Courier New"', 'monospace'],
      },
      boxShadow: {
        'auth': '0 0 0 1px rgba(26,140,130,.2), 0 32px 80px rgba(0,0,0,.45), 0 0 0 8px rgba(26,140,130,.07)',
        'card': '0 0 0 1px rgba(26,140,130,.2), 0 24px 60px rgba(0,0,0,.4), 0 0 0 6px rgba(26,140,130,.08)',
        'modal': '0 32px 80px rgba(0,0,0,.4)',
        'teal-md': '0 6px 20px rgba(26,140,130,.3)',
        'teal-lg': '0 10px 28px rgba(26,140,130,.4)',
      },
      animation: {
        'pulse-dot': 'pulseDot 1.8s ease-in-out infinite',
        'slide-in':  'slideIn .4s cubic-bezier(.16,1,.3,1) both',
        'modal-in':  'modalIn .3s cubic-bezier(.16,1,.3,1)',
        'fade-in':   'fadeIn .2s ease',
      },
      keyframes: {
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '.5', transform: 'scale(.7)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateY(24px) scale(.97)' },
          to:   { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        modalIn: {
          from: { opacity: '0', transform: 'scale(.93) translateY(16px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
