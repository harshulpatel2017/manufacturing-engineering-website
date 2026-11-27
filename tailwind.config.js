/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        steel: {
          950: '#070b12',
          900: '#0d1420',
          850: '#131d2e',
          800: '#1a263b',
        },
        precision: {
          amber: '#f59e0b',
          cyan: '#06b6d4',
        }
      }
    },
  },
  plugins: [],
}
