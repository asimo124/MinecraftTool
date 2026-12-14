/**
 * The Minecraft palette. Every color role in the template maps to a game material.
 * Keys are the template's own Tailwind color names, so its class names stay as they are.
 */

const grass = {
  50: '#E6F0E0',
  100: '#CFE3C4',
  200: '#B0D19E',
  300: '#97C780',
  400: '#8CCB66', // links and icons on dark surfaces
  500: '#5D9C3A', // grass top: borders, icons, non-text
  600: '#3F7A26', // grass, shaded: buttons, active nav
  700: '#336320',
  800: '#2A521A', // links on light surfaces
  900: '#1E3B13',
}

// Light mode uses the pale end for surfaces and the dark end for text; dark mode the reverse.
const stone = {
  50: '#E6E6E6',
  100: '#C6C6C6', // inventory gray: page background
  200: '#B8B8B8',
  300: '#A8A8B0', // andesite: muted text in dark mode
  400: '#6E6E76',
  500: '#4A4A4A', // stone: muted text in light mode
  600: '#4A4A52', // cobbled deepslate: borders in dark mode
  700: '#35353D',
  800: '#1F1F24', // deepslate: page background in dark mode
  900: '#1E1E1E',
}

const redstone = {
  50: '#FAEAE9',
  100: '#F3D5D3',
  200: '#F2C4C1',
  300: '#F3A7A2',
  400: '#F58F8A',
  500: '#D9453E',
  600: '#B3201A',
  700: '#8E1915',
  800: '#6E1310',
  900: '#4E0E0B',
}

const emerald = {
  50: '#E9F5EC',
  100: '#D3EBD9',
  200: '#A9D8B6',
  300: '#82CC97',
  400: '#6BD98E',
  500: '#2AA457',
  600: '#17803D',
  700: '#126631',
  800: '#0E4F26',
  900: '#0A391B',
}

const gold = {
  50: '#FCF6E0',
  100: '#F8EBBB',
  200: '#F4DE8E',
  300: '#F0D05F',
  400: '#ECC440',
  500: '#E8B923',
  600: '#E8B923',
  700: '#B98F0F',
  800: '#86680B',
  900: '#5C4707',
}

const lapis = {
  50: '#E6EAF6',
  100: '#CBD4EE',
  200: '#A3B3E0',
  300: '#7F95D8',
  400: '#8FA6F0',
  500: '#3C60CC',
  600: '#2546A8',
  700: '#1D3886',
  800: '#162A66',
  900: '#0F1D47',
}

const diamond = {
  50: '#E3F8F6',
  100: '#C3F0EB',
  200: '#97E4DC',
  300: '#6BD9CD',
  400: '#4BCFC1',
  500: '#2BC5B4',
  600: '#2BC5B4',
  700: '#1B8A7E',
  800: '#14665D',
  900: '#0D443E',
}

// The template's secondary color is purple.
const dirt = {
  50: '#F3ECE6',
  100: '#E6D8CC',
  600: '#866043',
  700: '#6C4D35',
  800: '#523A28',
}

/** The template's state shades, which sit beside each numbered scale. */
const states = (scale) => ({
  main: scale[600],
  surface: scale[50],
  border: scale[200],
  hover: scale[700],
  pressed: scale[800],
  focus: `${scale[600]}26`,
})

const colors = {
  primary: grass,
  neutral: stone,
  danger: { ...redstone, ...states(redstone) },
  success: { ...emerald, ...states(emerald) },
  warning: { ...gold, ...states(gold) },
  info: { ...lapis, ...states(lapis) },
  cyan: diamond,
  lilac: dirt,
  dark: { 1: stone[800], 2: '#2E2E35', 3: stone[700] }, // 2 is polished deepslate: panels
  light: { 50: stone[50], 100: stone[100], 600: grass[50], 700: stone[700], 800: stone[800] },
  indigo: lapis[600],
  purple: dirt[600],
  red: redstone[600],
  yellow: gold[600],
  orange: '#C56A1E', // copper
  pink: '#B8467F', // pink petals
  'primary-light': stone[600],
  'yellow-light': `${gold[600]}26`,
  'purple-light': `${dirt[600]}26`,
  'pink-light': '#B8467F26',
  'primary-light-white': `${grass[600]}40`,
  'yellow-light-white': `${gold[600]}40`,
  'purple-light-white': `${dirt[600]}40`,
  'pink-light-white': '#B8467F40',

  // Names the Flowbite plugin looks up.
  gray: stone,
  blue: grass,

  // Not in the template.
  diamond: diamond[500], // selected row, focus ring
  xp: { track: '#3A3A3A', full: '#7EFC20' },
}

const materials = {
  surface: '#DADADA', // light stone: panels
  field: '#F0F0F0', // quartz: form fields, and text in dark mode
  darkOak: '#4A321B', // navbar
  bevelLight: '#FFFFFF',
  bevelDark: '#373737',
}

module.exports = { colors, materials }
