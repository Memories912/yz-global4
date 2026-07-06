/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ice-white': '#F7FAFC',
        'mist-blue': '#EAF4F8',
        'cloud-gray': '#F1F5F9',
        'carbon-navy': '#102A43',
        'graphite': '#334E68',
        'arctic-cyan': '#00A7C4',
        'signal-blue': '#2563EB',
        'emerald-teal': '#0F9F8F',
        'cool-silver': '#CBD5E1',
        'deep-ocean': '#0B1F33',
      },
      fontFamily: {
        sans: ['Inter', 'Geist', 'Satoshi', 'PingFang SC', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
      animation: {
        'flow': 'flow 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'draw-line': 'draw-line 1.5s ease-out forwards',
      },
      keyframes: {
        flow: {
          '0%, 100%': { strokeDashoffset: '0' },
          '50%': { strokeDashoffset: '-20' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 167, 196, 0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(0, 167, 196, 0.2)' },
        },
        'draw-line': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
