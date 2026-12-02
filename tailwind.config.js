/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        gothic: ['UnifrakturMaguntia', 'serif'],
        headline: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        editorial: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#EBE5D9',
        paperdark: '#E2DACB',
        paperlight: '#F2EDE2',
        ink: '#171513',
        charcoal: '#4A453E',
        inkmuted: '#6B645A',
      },
    },
  },
  plugins: [],
};
