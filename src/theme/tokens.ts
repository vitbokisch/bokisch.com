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

/** The lightest point of the contact section's dark metal. Text there is tested against it. */
const GRAPHITE = '#2C3036'

export const color = {
  /** Page canvas. */
  bg: t('#F1F2F4', '#0C0D0F'),
  /** Cards. */
  surface: t('#FAFAFB', '#141619'),
  /** One step up: chips, covers, hovered cells. */
  raised: t('#E5E7EB', '#1D2024'),
  /** Code. */
  well: t('#FBFBFC', '#101215'),
  /** The header, once the page scrolls under it. */
  glass: t('rgba(241,242,244,.9)', 'rgba(12,13,15,.88)'),
  line: t('#D7DADF', '#282B30'),
  lineStrong: t('#A9AEB7', '#4A4F57'),

  /** Headlines. */
  strong: t('#101215', '#F6F7F9'),
  /** Body text. */
  ink: t('#1B1E22', '#E3E5E9'),
  /** Secondary text. */
  mist: t('#454A52', '#B3B8C0'),
  /** Tertiary text: dates, captions, the quiet half of a headline. */
  fog: t('#5C626C', '#8F959F'),

  /** Copper as text and focus rings. Everything else is platinum. */
  accent: t('#A8471F', '#F7A680'),
  /** Fresh copper for what isn't text: the line, dots, bars. On light it is too bright to read. */
  spark: t('#D4622F', '#FB9263'),
  accentSoft: t('rgba(212,98,47,.1)', 'rgba(251,146,99,.14)'),
  /** Copper as a surface, with its text: the button that matters most on a screen. */
  accentFill: t('#C0552B', '#FB9263'),
  accentHover: t('#A94822', '#FFAB85'),
  onAccent: t('#FFFFFF', '#141619'),

  /** The inverted button. */
  solid: t('#15171A', '#F1F2F4'),
  solidHover: t('#33373D', '#FFFFFF'),
  onSolid: t('#FAFAFB', '#101215'),

  /** The other bars in a comparison. */
  bar: t('#C6CAD1', '#3A3E45'),
  selection: t('rgba(212,98,47,.22)', 'rgba(251,146,99,.3)'),

  /** The projects' own colours. They appear inside an `Exhibit`, nowhere else. */
  ember: t('#B83A08', '#FF7A40'),
  lime: t('#4A6700', '#C8FF3A'),
} as const satisfies Record<string, Tone>

export type ColorKey = keyof typeof color

/** Whole CSS values that differ between the themes. */
export const effect = {
  /** Light from above, at the top of every page. */
  sweep: t(
    'linear-gradient(#E3E5E9, rgba(241,242,244,0))',
    'linear-gradient(#17191D, rgba(12,13,15,0))',
  ),
  /** Brushed platinum, for the second line of the hero's headline. */
  metal: t(
    'linear-gradient(100deg, #3F454E 0, #7B838F 38%, #565D68 58%, #7B838F 82%, #4B515B 100%)',
    'linear-gradient(100deg, #8D939C 0, #F4F6F9 36%, #A3AAB4 58%, #E3E7EC 80%, #8B919B 100%)',
  ),
  /** A narrow light that crosses the metal once. */
  glint: both(
    'linear-gradient(105deg, rgba(255,255,255,0) 42%, rgba(255,255,255,.85) 50%, rgba(255,255,255,0) 58%)',
  ),
  /** The soft round shadow behind the portrait. On dark it is light, or it would not show. */
  halo: t(
    'radial-gradient(closest-side, rgba(58,65,77,.5) 0, rgba(74,82,95,.34) 38%, rgba(120,128,140,.13) 70%, rgba(120,128,140,0) 100%)',
    'radial-gradient(closest-side, rgba(196,206,220,.32) 0, rgba(160,170,186,.18) 40%, rgba(120,130,146,.06) 70%, rgba(120,130,146,0) 100%)',
  ),
  /** The year's arch: platinum in January, copper by December. */
  engraving: t(
    'linear-gradient(90deg, #A3AAB5 0, #6F7783 38%, #8D6F66 60%, #D4622F 88%)',
    'linear-gradient(90deg, #6B727D 0, #C3C9D2 40%, #D8B2A2 62%, #FB9263 88%)',
  ),
  /** Lifts a cut-out photo off the page. */
  lift: both('drop-shadow(0 0 1px rgba(16,18,21,.28)) drop-shadow(0 14px 34px rgba(16,18,21,.22))'),
  /** The dark metal of the contact section. */
  graphite: both(
    `linear-gradient(115deg, #1B1D21 0, ${GRAPHITE} 30%, #1A1C20 56%, #282B31 80%, #15171A 100%)`,
  ),
  /** Pyreon's gradient, for its mark and its bar in a chart. */
  emberFill: both('linear-gradient(95deg, #FF1F8C 0%, #FF5E1A 55%, #FFC83D 100%)'),
  cardShadow: t('0 1px 2px rgba(16,18,21,.05)', 'none'),
} as const satisfies Record<string, Tone>

export type EffectKey = keyof typeof effect

/**
 * `data-theme="graphite"` turns a section to dark metal. Only the values that
 * change are here; the components inside it stay the same.
 */
export const onGraphite: Partial<Record<ColorKey, string>> = {
  bg: GRAPHITE,
  surface: GRAPHITE,
  line: 'rgba(255,255,255,.18)',
  lineStrong: 'rgba(255,255,255,.45)',
  strong: '#FFFFFF',
  ink: '#FFFFFF',
  mist: '#D5DAE1',
  fog: '#B9C0CA',
  accent: '#FFB694',
  spark: '#FB9263',
  accentFill: '#FB9263',
  accentHover: '#FFAB85',
  onAccent: '#141619',
  solid: '#FFFFFF',
  solidHover: '#D5DAE1',
  onSolid: '#101215',
}
