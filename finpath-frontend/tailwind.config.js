/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D6A4F',
          50: '#F0F7F4',
          100: '#D6EDE4',
          200: '#AEDBC9',
          300: '#74C69D',
          400: '#52B788',
          500: '#2D6A4F',
          600: '#1B4332',
          700: '#143327',
        },
        sage: { DEFAULT: '#74C69D', light: '#B7E4C7' },
        cream: { DEFAULT: '#FAF8F5', dark: '#F2EEE9' },
        charcoal: { DEFAULT: '#1C1C1E', light: '#3A3A3C', muted: '#6C6C70' },
        gold: { DEFAULT: '#C9A84C', light: '#E8D5A3' },
        success: '#40916C',
        warning: '#E9B949',
        danger: '#D62828',
        info: '#457B9D',
      },
      fontFamily: { sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px 0 rgba(0,0,0,0.08), 0 2px 4px -1px rgba(0,0,0,0.06)',
        modal: '0 20px 60px -15px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
