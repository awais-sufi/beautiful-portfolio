/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
    "!./node_modules/**",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'background-primary': 'hsl(var(--background-primary-hsl))',
        'background-secondary': 'hsl(var(--background-secondary-hsl))',
        'background-tertiary': 'hsl(var(--background-tertiary-hsl))',
        'text-primary': 'hsl(var(--text-primary-hsl))',
        'text-secondary': 'hsl(var(--text-secondary-hsl))',
        'accent': 'hsl(var(--accent-hsl))',
        'glass-bg': 'hsl(var(--glass-bg))',
        'glass-border': 'hsl(var(--glass-border))',
      },
      fontFamily: {
         mono: ['"Fira Code"', 'monospace'],
         sans: ['"Inter"', 'sans-serif'],
         display: ['"Ballmain"', '"Outfit"', 'sans-serif'],
         serif: ['"Cormorant Garamond"', 'serif'],
      }
    }
  },
  plugins: [],
}