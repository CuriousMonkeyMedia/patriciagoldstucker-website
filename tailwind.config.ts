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
