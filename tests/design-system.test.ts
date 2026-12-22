import { describe, expect, it } from 'vitest'

import { darkPalette, lightPalette } from '../plugins/code-theme.ts'
import { color, type ColorKey, onGraphite } from '../src/theme/tokens.ts'
import { islandCss } from '../src/ui/island-css.ts'

const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255

    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string): number => {
  const [dark, light] = [luminance(a), luminance(b)].toSorted((x, y) => x - y) as [number, number]

  return (light + 0.05) / (dark + 0.05)
}

const TEXT: ColorKey[] = ['strong', 'ink', 'mist', 'fog', 'accent', 'ember', 'lime']
const GROUND: ColorKey[] = ['bg', 'surface', 'raised', 'well']

const FILLS: [ColorKey, ColorKey][] = [
  ['onSolid', 'solid'],
  ['onSolid', 'solidHover'],
  ['onAccent', 'accentFill'],
  ['onAccent', 'accentHover'],
]

describe.each(['light', 'dark'] as const)('%s theme', (mode) => {
  it.each(TEXT.flatMap((t) => GROUND.map((g) => [t, g] as const)))(
    '%s is readable on %s',
    (text, ground) => {
      expect(contrast(color[text][mode], color[ground][mode])).toBeGreaterThanOrEqual(4.5)
    },
  )

  it.each(FILLS)('%s is readable on %s', (text, fill) => {
    expect(contrast(color[text][mode], color[fill][mode])).toBeGreaterThanOrEqual(4.5)
  })
})

describe('the graphite section', () => {
  it.each(['strong', 'ink', 'mist', 'fog', 'accent'] as const)('%s is readable on it', (text) => {
    expect(contrast(onGraphite[text] as string, onGraphite.bg as string)).toBeGreaterThanOrEqual(
      4.5,
    )
  })
})

describe.each([
  ['light', lightPalette],
  ['dark', darkPalette],
])('code in the %s theme', (_, { bg, ...words }) => {
  it.each(Object.entries(words))('%s is readable', (_word, value) => {
    expect(contrast(value, bg)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('the button in islands', () => {
  it('has a class for every state and size of the Button component', () => {
    const css = islandCss()
    const names = ['primary', 'accent', 'outline', 'small', 'medium', 'large']

    for (const name of names) expect(css).toContain(`.btn--${name}{`)
  })
})
