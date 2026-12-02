import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: '#1F261A',
        honey: '#E8DCC8', // warm beige for the bars and bands (from the original site)
        wine: '#92400E',  // amber accent (original site)
        brown: '#78350F', // amber-brown headings and text (original site)
        olive: '#4F5631',
        gilt: {
          DEFAULT: '#B98B3C',
          deep: '#7E5A1E',
        },
        storm: '#8E9A9B',
        mist: '#F0E6D6',
        paper: '#F5F1E8',
        ink: '#2C1810',
      },
      fontFamily: {
        display: ['"IM Fell English"', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        measure: '68ch',
      },
    },
  },
  plugins: [],
} satisfies Config
