import { color, type ColorKey, effect, type EffectKey, onGraphite, type Tone } from './tokens'

/** `clamp()` between two px sizes, growing with the viewport in between. */
const fluid = (min: number, vw: number, max: number) => `clamp(${min}px, ${vw}vw, ${max}px)`

/** `{ ink: 'var(--c-ink)', … }`: components name a colour, `<html data-theme>` picks its value. */
const refs = <K extends string>(prefix: string, tones: Record<K, Tone>) =>
  Object.fromEntries(Object.keys(tones).map((k) => [k, `var(--${prefix}-${k})`])) as Record<
    K,
    string
  >

/**
 * The unistyle theme that `<PyreonUI>` provides and every `.theme((t) => …)`
 * callback receives. Numbers are px; unistyle writes them as rem.
 */
export const theme = {
  rootSize: 16,
  breakpoints: { xs: 0, sm: 576, md: 768, lg: 1024, xl: 1280 },

  color: refs<ColorKey>('c', color),
  effect: refs<EffectKey>('e', effect),

  spacing: { none: 0, xxs: 4, xs: 8, s: 12, m: 16, l: 24, xl: 32, xxl: 48, huge: 72, vast: 112 },
  radius: { small: 8, control: 12, card: 18, panel: 28 },

  font: {
    sans: "var(--pyreon-font-instrument-sans, 'Instrument Sans'), 'Instrument Sans Fallback', ui-sans-serif, system-ui, sans-serif",
    mono: "var(--pyreon-font-jetbrains-mono, 'JetBrains Mono'), 'JetBrains Mono Fallback', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  weight: { regular: 400, medium: 500, bold: 600 },

  /** Display and text styles. A component takes a whole one, never a loose size. */
  text: {
    page: { fontSize: fluid(42, 6.4, 92), lineHeight: 1, letterSpacing: '-.05em' },
    section: { fontSize: fluid(33, 4.2, 58), lineHeight: 1.06, letterSpacing: '-.042em' },
    title: { fontSize: fluid(24, 2.1, 29), lineHeight: 1.16, letterSpacing: '-.03em' },
    card: { fontSize: 19, lineHeight: 1.3, letterSpacing: '-.018em' },
    numeral: { fontSize: fluid(56, 6.6, 96), lineHeight: 0.92, letterSpacing: '-.055em' },
    stat: { fontSize: fluid(32, 3.2, 44), lineHeight: 1, letterSpacing: '-.04em' },
    lede: { fontSize: fluid(18, 1.5, 21), lineHeight: 1.5, letterSpacing: '-.012em' },
    body: { fontSize: 17, lineHeight: 1.6, letterSpacing: '-.006em' },
    small: { fontSize: 15.5, lineHeight: 1.55 },
    caption: { fontSize: 14, lineHeight: 1.5 },
    code: { fontSize: 14, lineHeight: 1.75 },
  },

  layout: { max: 1240, prose: 720, tap: 44, inset: 'clamp(24px, 3vw, 40px)' },
} as const

export type SiteTheme = typeof theme
export type SpacingKey = keyof SiteTheme['spacing']
export type TextKey = keyof SiteTheme['text']

const declare = (mode: keyof Tone) =>
  [
    ...Object.entries(color).map(([k, v]) => `--c-${k}:${v[mode]}`),
    ...Object.entries(effect).map(([k, v]) => `--e-${k}:${v[mode]}`),
  ].join(';')

/**
 * The tokens as custom properties. `data-theme` works on any element, so a
 * dark panel can stand on a light page. Without one the page is light.
 */
export const cssVars = [
  `:root,[data-theme=light]{--f-sans:${theme.font.sans};--f-mono:${theme.font.mono};${declare('light')}}`,
  `[data-theme=dark]{${declare('dark')}}`,
  `[data-theme=graphite]{${Object.entries(onGraphite)
    .map(([k, v]) => `--c-${k}:${v}`)
    .join(';')};--e-engraving:${effect.engraving.dark}}`,
].join('')
