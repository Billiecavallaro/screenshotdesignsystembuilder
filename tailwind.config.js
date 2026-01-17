/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#87CEEB',
        'bella-orange': '#FF6B35',
        'light-gray': '#E5E5E5',
      },
      backgroundImage: {
        'gradient-blue': 'linear-gradient(135deg, #87CEEB 0%, #B0E0E6 100%)',
      },
    },
  },
  plugins: [],
}

