/**
 * The raw values of the design system. Components do not read this file: they
 * read the theme (src/theme/theme.ts), which names these values by their job.
 * The resume PDF and the share images do, because they cannot use CSS variables.
 */
export interface Tone {
  readonly light: string
  readonly dark: string
}

const t = (light: string, dark: string): Tone => ({ light, dark })
const both = (value: string): Tone => t(value, value)

/** The one colour of this site. Everything else is neutral. */
const BLUE = '#2438E8'

export const color = {
  /** Page canvas. */
  bg: t('#F3F4F6', '#0E0F12'),
  /** Cards. */
  surface: t('#FFFFFF', '#15171B'),
  /** One step up: chips, covers, hovered cells. */
  raised: t('#E8EAEE', '#1D2025'),
  /** Code. */
  well: t('#FFFFFF', '#121417'),
  /** The header, once the page scrolls under it. */
  glass: t('rgba(243,244,246,.88)', 'rgba(14,15,18,.86)'),
  line: t('#DADDE3', '#292C33'),
  lineStrong: t('#B4B9C4', '#474C57'),

  /** Headlines. */
  strong: t('#101216', '#F6F7F9'),
  /** Body text. */
  ink: t('#1B1E24', '#E3E5EA'),
  /** Secondary text. */
  mist: t('#474C56', '#B6BBC5'),
  /** Tertiary text: dates, captions, the quiet half of a headline. */
  fog: t('#5F6571', '#9096A2'),

  /** Blue as text, marks and focus rings. */
  accent: t(BLUE, '#93A2FF'),
  accentSoft: t('rgba(36,56,232,.08)', 'rgba(147,162,255,.12)'),
  /** Blue as a surface, with its text. */
  accentFill: both(BLUE),
  accentHover: t('#1B2BC4', '#3A4DF2'),
  onAccent: both('#FFFFFF'),

  /** The inverted button. */
  solid: t('#14161A', '#F3F4F6'),
  solidHover: t('#33373F', '#FFFFFF'),
  onSolid: t('#FFFFFF', '#101216'),

  /** The other bars in a comparison. */
  bar: t('#C9CDD6', '#3A3E47'),
  selection: t('rgba(36,56,232,.20)', 'rgba(147,162,255,.34)'),

  /** The projects' own colours. They appear inside an `Exhibit`, nowhere else. */
  ember: t('#B83A08', '#FF7A40'),
  lime: t('#4A6700', '#C8FF3A'),
} as const satisfies Record<string, Tone>

export type ColorKey = keyof typeof color

/** Whole CSS values that differ between the themes. */
export const effect = {
  /** Studio light: brightest where the portrait stands. */
  studio: t(
    'radial-gradient(62% 72% at 40% 44%, #F6F7F9 0, #E9EBEF 58%, #DDE0E6 100%)',
    'radial-gradient(48% 64% at 40% 46%, #3B404B 0, #1D2026 58%, #0E0F12 100%)',
  ),
  /** The same light on pages without a portrait: it falls from above and fades out. */
  sweep: t(
    'linear-gradient(#DFE2E8, rgba(243,244,246,0))',
    'linear-gradient(#24272F, rgba(14,15,18,0))',
  ),
  /** Pyreon's gradient, for its mark and its bar in a chart. */
  emberFill: both('linear-gradient(95deg, #FF1F8C 0%, #FF5E1A 55%, #FFC83D 100%)'),
  cardShadow: t('0 1px 2px rgba(16,18,22,.04)', 'none'),
} as const satisfies Record<string, Tone>

export type EffectKey = keyof typeof effect

/**
 * `data-theme="accent"` turns a section blue. Only the values that change are
 * here; the components inside it stay the same.
 */
export const onBlue: Partial<Record<ColorKey, string>> = {
  bg: BLUE,
  surface: BLUE,
  line: 'rgba(255,255,255,.28)',
  lineStrong: 'rgba(255,255,255,.6)',
  strong: '#FFFFFF',
  ink: '#FFFFFF',
  mist: '#E6E9FF',
  fog: '#D3D9FF',
  accent: '#FFFFFF',
  solid: '#FFFFFF',
  solidHover: '#E6E9FF',
  onSolid: '#101216',
}
