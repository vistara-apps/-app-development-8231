/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 15% 95%)',
        'accent': 'hsl(180 70% 55%)',
        'primary': 'hsl(220 80% 50%)',
        'surface': 'hsl(220 15% 100%)',
        'text-primary': 'hsl(220 15% 15%)',
        'text-secondary': 'hsl(220 15% 40%)',
        'dark-bg': 'hsl(220 15% 8%)',
        'dark-surface': 'hsl(220 15% 12%)',
        'dark-text': 'hsl(220 15% 85%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 15%, 40%, 0.08)',
        'card-dark': '0 4px 16px hsla(220, 15%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
}