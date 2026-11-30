import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['"Bodoni Moda"', 'serif'],
        'subheading': ['"Bodoni Moda"', 'serif'],
        'body': ['"Lora"', 'serif'],
        'accent': ['"Bodoni Moda"', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
