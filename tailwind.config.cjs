module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#05070D',
        panel: '#0D1222',
        cyan: '#00D9FF',
        sky: '#29F0FF',
        accent: '#FF3B5C'
      },
      boxShadow: {
        'premium': '0 10px 30px rgba(0,0,0,0.6), 0 2px 6px rgba(0,217,255,0.06)'
      }
    }
  },
  plugins: []
}
