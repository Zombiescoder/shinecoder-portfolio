/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
      colors: {
        // Main gradient colors
        'main': {
          DEFAULT: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
          from: '#8B5CF6',
          to: '#EC4899',
        },
        // Blue gradient
        'blue-gradient': {
          DEFAULT: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
          from: '#60A5FA',
          to: '#3B82F6',
        },
        // Solid colors
        'dark-navy': '#202745',
        'pure-white': '#FFFFFF',
        // Linear Blue variants
        'linear-blue': '#235EAD',
        'linear-medium-blue': '#3B82F6',
        // Gradient colors
        'gradient-blue-purple': {
          from: '#3B82F6',
          to: '#8B5CF6',
        },
        'gradient-light-blue-purple': {
          from: '#93C5FD',
          to: '#C4B5FD',
        },
        // Magenta/Pink variants
        'deep-magenta': '#D946EF',
        'bright-pink': '#EC4899',
        'coral-pink': '#F87171',
        'pastel-pink': '#FBCFE8',
        // Brand colors
        'brand': {
          primary: '#235EAD',
          secondary: '#8B5CF6',
          accent: '#EC4899',
          dark: '#202745',
        },
        // E-commerce specific colors
        'ecommerce': {
          pink: '#EA3E69',
          blue: '#3842F5',
        },
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
        'gradient-blue': 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
        'gradient-blue-purple': 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
        'gradient-light-blue-purple': 'linear-gradient(135deg, #93C5FD 0%, #C4B5FD 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}

