/**
 * PostCSS plugin: swaps colors that are hard-coded in the template's (and Flowbite's)
 * CSS, which the Tailwind palette can't reach. Runs on every build, so the template
 * files stay exactly as shipped and can be replaced by an update.
 */
const { colors, materials } = require('./palette.cjs')

const { primary, neutral, danger, success, warning, info, cyan, lilac } = colors

const COLOR_MAP = {
  // Template
  '#487FFF': primary[600],
  '#4B5563': neutral[600],
  '#EF4A00': danger[600],
  '#FF9F29': warning[600],
  '#45B369': success[600],
  '#273142': colors.dark[2],
  '#F5F3E6': materials.darkOak, // navbar gradient
  '#F2F5FA': materials.darkOak,
  '#F7E9FF': lilac[50],
  '#FDF8F7': neutral[50],
  '#B159FF': lilac[600],
  '#8B08FE': lilac[800],
  '#9C2BFF': lilac[600],
  '#7397FD': info[500],
  '#5077E5': info[600],
  '#5B86FF': info[500],
  '#144BD6': info[600],
  '#2FD8E4': cyan[500],
  '#04B4C0': cyan[700],
  '#06CFDD': cyan[500],
  '#FFB359': warning[400],
  '#FB9B29': warning[700],
  '#FDA43A': warning[500],
  '#1D80FC': primary[600],
  '#6221F5': lilac[600],
  '#019063': success[600],
  '#FF8303': warning[600],
  '#2E2D74': '#000000', // shadows
  // Flowbite
  '#F9FAFB': neutral[50],
  '#E5E7EB': neutral[200],
  '#D1D5DB': neutral[300],
  '#9CA3AF': neutral[400],
  '#6B7280': neutral[500],
  '#374151': neutral[700],
  '#1F2937': neutral[800],
  '#111827': neutral[900],
  '#1C64F2': primary[600],
  '#3F83F8': primary[500],
  '#3B82F6': primary[500],
  '#A4CAFE': primary[200],
  '#7E3AF2': lilac[600],
  '#EDEBFE': lilac[50],
}

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const toHex = (rgb) => `#${rgb.map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`.toUpperCase()

const WHITE = '#FFFFFF'
const HEX = /(#|%23)([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b/gi
const RGB = /(rgba?\(\s*)(\d{1,3})(\s*,\s*|\s+)(\d{1,3})(\s*,\s*|\s+)(\d{1,3})/gi

function recolor(value, whiteBecomes = WHITE) {
  const swap = (hex) => (hex === WHITE ? whiteBecomes : COLOR_MAP[hex])
  return value
    .replace(HEX, (match, hash, digits) => {
      const full = digits.length === 3 ? digits.replace(/./g, '$&$&') : digits
      const next = swap(`#${full.slice(0, 6).toUpperCase()}`)
      return next ? hash + next.slice(1) + full.slice(6) : match
    })
    .replace(RGB, (match, open, r, gap1, g, gap2, b) => {
      const next = swap(toHex([r, g, b]))
      return next ? open + channels(next).join(gap1.includes(',') ? ', ' : ' ') : match
    })
}

/** White means "panel" as a background, and "quartz" as dark-mode text. */
function whiteFor(decl) {
  if (/^background(-color)?$/.test(decl.prop)) return materials.surface
  if (decl.prop === 'color' && /\.dark\b/.test(decl.parent.selector ?? '')) return materials.field
  return WHITE
}

const plugin = () => ({
  postcssPlugin: 'minecraft-recolor',
  OnceExit(root) {
    // The theme file already says exactly what it means.
    if (root.source?.input.file?.endsWith('minecraft-theme.css')) return
    root.walkDecls((decl) => {
      if (/#|%23|rgb/i.test(decl.value)) decl.value = recolor(decl.value, whiteFor(decl))
    })
  },
})
plugin.postcss = true

module.exports = plugin
module.exports.recolor = recolor
module.exports.COLOR_MAP = COLOR_MAP
