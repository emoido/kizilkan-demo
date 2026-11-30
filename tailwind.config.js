/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {
      colors: {
        ink: '#161a1f',
        slate: { 50: '#f6f7f8', 100: '#eceef1', 200: '#d6dbe1', 300: '#aab2bd', 400: '#7c8694', 500: '#5b6572', 600: '#454e59', 700: '#333a43', 800: '#242931', 900: '#1a1e24' },
        // Sampled from assets/real/brand/logo-full.png (dominant red #a82320) — the
        // one accent colour the brief asks to carry over from the existing logo.
        brand: { DEFAULT: '#a8241f', 50: '#fbeae8', 100: '#f5d0cd', 400: '#c2453d', 500: '#a8241f', 600: '#8a1d19', 700: '#6e1613' },
        // Controlled steel blue for secondary information hierarchy (specs, badges) —
        // never a second CTA colour, per the brief.
        steel: { DEFAULT: '#3c5268', 50: '#eef1f4', 100: '#d7dee5', 400: '#5c7488', 500: '#3c5268', 600: '#2b3c4c' },
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
