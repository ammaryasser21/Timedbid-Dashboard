/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      width: {
        'fill-available': '-webkit-fill-available',
      },
      colors: {
        primary: '#d99e4c',
        secondary: '#331e00a4',
        'real-background': '#ffffff',
        background: '#fcf9f4', // A slightly off-white version of #804b0009
        foreground: 'rgba(128, 74, 0, 0.015)',
        'badge-color': 'rgb(251, 245, 237)',
        text: {
          DEFAULT: 'rgba(38, 22, 0, 0.9)',
          secondary: 'rgba(51, 30, 0, 0.65)',
        },
        icon: 'rgba(77, 45, 0, 0.45)',
        // Dark Theme Colors
        dark: {
          'real-background': '#1c1a17',
          background: '#24211d',
          foreground: 'rgba(217, 158, 76, 0.12)',
          'badge-color': '#2e2b26',
          secondary: '#d99e4c',
           text: {
             DEFAULT: 'rgba(255, 255, 255, 0.92)',
             secondary: 'rgba(255, 255, 255, 0.65)',
           },
           icon: '#d99e4c',
        }
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      boxShadow: {
        'raised': '0px 4px 8px -2px rgba(0, 0, 0, 0.04), 0px 2px 4px -2px rgba(0, 0, 0, 0.08)',
        'overlay': '0px 20px 24px -4px rgba(0, 0, 0, 0.08), 0px 8px 8px -4px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};