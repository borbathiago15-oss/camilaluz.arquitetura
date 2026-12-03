/** Paleta e tipografia oficiais da marca — não alterar sem autorização. */
export default {
  content: ['./src/**/*.{html,js,json}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF3E5',
        warm: '#F7EDDF',
        sand: '#D8C1AD',
        terracotta: '#9E7758',
        taupe: '#8A725F',
        darkbrown: '#3C1C05',
        sage: '#5C6B4F',
        ink: '#2A1606'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      maxWidth: { content: '1440px' }
    }
  },
  plugins: []
}
