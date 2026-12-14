// @vitest-environment node
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'
import * as sass from 'sass'
import tailwindcss from 'tailwindcss'
import { expect, it } from 'vitest'
import palette from '../theme/palette.cjs'
import recolorPlugin from '../theme/recolor.cjs'

const { colors, materials } = palette
const { COLOR_MAP } = recolorPlugin

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

const { primary, neutral, success, warning, danger, info, dark, lilac, diamond } = colors

it.each([
  ['button', '#FFFFFF', primary[600]],
  ['secondary', '#FFFFFF', lilac[600]],
  ['navbar', '#FFFFFF', materials.darkOak],
  ['success', '#FFFFFF', success[600]],
  ['danger', '#FFFFFF', danger[600]],
  ['info', '#FFFFFF', info[600]],
  ['warning', neutral[900], warning[600]],
  ['highlight', neutral[900], diamond],
  ['light page text', neutral[900], neutral[100]],
  ['light muted text', neutral[500], neutral[100]],
  ['light panel text', neutral[600], materials.surface],
  ['light link', primary[800], neutral[100]],
  ['dark page text', materials.field, neutral[800]],
  ['dark panel text', materials.field, dark[2]],
  ['dark muted text', neutral[300], dark[2]],
  ['dark link', primary[400], dark[2]],
])('%s text meets WCAG AA', (name, text, background) => {
  expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5)
})

it('leaves no template color in the built CSS', async () => {
  const entry = fileURLToPath(new URL('../src/assets/template/scss/style.scss', import.meta.url))
  const source = sass.compile(entry, { silenceDeprecations: ['import'], logger: sass.Logger.silent }).css
  const { css } = await postcss([tailwindcss('./tailwind.config.cjs'), recolorPlugin]).process(source, { from: undefined })

  const allowed = JSON.stringify([colors, materials, '#000000', '#FFFFFF']).toUpperCase()
  const found = new Set()
  for (const [, hex] of css.matchAll(/(?:#|%23)([0-9a-f]{6}|[0-9a-f]{3})(?:[0-9a-f]{2})?\b/gi)) {
    found.add(`#${hex.length === 3 ? hex.replace(/./g, '$&$&') : hex}`.toUpperCase())
  }
  for (const [, ...rgb] of css.matchAll(/rgba?\((\d+)[\s,]+(\d+)[\s,]+(\d+)/g)) {
    found.add(`#${rgb.map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`.toUpperCase())
  }
  expect([...found].filter((hex) => !allowed.includes(hex))).toEqual([])
  expect(Object.values(COLOR_MAP)).not.toContain(undefined)
})
