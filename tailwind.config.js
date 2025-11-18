/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'mono': ['Space Grotesk', 'monospace'],
      },
      colors: {
        'deep-black': '#0E0E0E',
        'off-white': '#F3F3F3',
        'medium-gray': '#A0A0A0',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(255, 255, 255, 0.1)',
        'glow-accent': '0 0 30px rgba(var(--accent-color), 0.3)',
      },
    },
  },
  plugins: [],
};
