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
        wine: '#7A2633',  // hover / accent colour
        brown: '#2A2114', // text on golden yellow
        olive: '#4F5631',
        gilt: {
          DEFAULT: '#B98B3C',
          deep: '#7E5A1E',
        },
        storm: '#8E9A9B',
        mist: '#EFE7D8',
        paper: '#F6F1E7',
        ink: '#20241B',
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
