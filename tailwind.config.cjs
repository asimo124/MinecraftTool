// The template's config, with its colors replaced by the Minecraft palette.
const { colors } = require('./theme/palette.cjs')

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js}"
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      serif: ['Inter', 'sans-serif'],
    },
    "colors": colors,
    container: {
      center: true,
    },
    screens: {
      'xs': '425px',
      // => @media (min-width: 576px) { ... }

      'sm': '576px',
      // => @media (min-width: 576px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '992px',
      // => @media (min-width: 992px) { ... }

      'xl': '1200px',
      // => @media (min-width: 1200px) { ... }

      '2xl': '1400px',
      // => @media (min-width: 1400px) { ... }

      '3xl': '1650px',
      // => @media (min-width: 1650px) { ... }
    },
  },
  plugins: [
    require('flowbite/plugin'),
    require('flowbite/plugin')({
      datatables: true,
    }),
    function ({ addComponents }) {
      addComponents({
        '.container': {
          maxWidth: '100%',
          '@screen sm': {
            maxWidth: '540px',
          },
          '@screen md': {
            maxWidth: '720px',
          },
          '@screen lg': {
            maxWidth: '960px',
          },
          '@screen xl': {
            maxWidth: '1140px',
          },
          '@screen 2xl': {
            maxWidth: '1320px',
          },
          '@screen 3xl': {
            maxWidth: '1600px',
          }
        }
      })
    }
  ]
}
