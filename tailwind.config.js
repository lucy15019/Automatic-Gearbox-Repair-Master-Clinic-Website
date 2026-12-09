/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#06090F',
        navy: '#0B1120',
        slateDark: '#111827',
        panel: '#141C2B',
        crimson: {
          DEFAULT: '#DC2626',
          bright: '#EF4444',
          deep: '#991B1B',
        },
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          muted: '#D97706',
        },
        silver: {
          DEFAULT: '#CBD5E1',
          muted: '#94A3B8',
          bright: '#F1F5F9',
        },
      },
      fontFamily: {
        display: ['"Rajdhani"', '"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'grid-tech':
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        'glow-red': '0 0 32px -4px rgba(220, 38, 38, 0.45)',
        'glow-gold': '0 0 28px -6px rgba(245, 158, 11, 0.35)',
        'panel-metal': '0 20px 50px -15px rgba(0, 0, 0, 0.75), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
};
