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
        slate: {
          deep: '#0F172A',
          mid: '#1E293B',
          surface: '#334155',
          border: '#475569',
        },
        stone: {
          DEFAULT: '#64748B',
          light: '#94A3B8',
        },
        primary: {
          white: '#F8FAFC',
          dim: '#CBD5E1',
          muted: '#94A3B8',
        },
        emerald: {
          DEFAULT: '#10B981',
          bright: '#34D399',
          dim: 'rgba(16, 185, 129, 0.15)',
        },
        status: {
          rose: '#F43F5E',
          amber: '#F59E0B',
          emerald: '#10B981',
        },
      },
      fontFamily: {
        mono: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(71, 85, 105, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(71, 85, 105, 0.15) 1px, transparent 1px)`,
      },
      backgroundSize: {
        'grid-40': '40px 40px',
      },
      animation: {
        'emerald-pulse': 'emerald-pulse 2s infinite',
        'marquee': 'marquee-scroll 40s linear infinite',
      },
    },
  },
  plugins: [],
};