/**
 * Every colour, size and motion value on the site. Components read from here
 * and never write a hex or a pixel size of their own.
 *
 * A `Tone` differs between the light and the dark theme. The kit resolves it
 * with rocketstyle's `mode()` helper; under `cssVariables` mode that is one
 * custom property switched by `<html data-theme>`, so a theme change is a
 * single attribute write. The islands' plain CSS reads the same values as
 * `--c-<name>` (see `cssVars` below).
 */
export interface Tone {
  readonly light: string
  readonly dark: string
}

const t = (light: string, dark: string): Tone => ({ light, dark })

/** The one saturated colour: a signal lamp. Always a fill with ink on it, never body text. */
export const LAMP = '#FFB21A'

export const color = {
  /** Page canvas. */
  bg: t('#EEF2EF', '#0C1714'),
  /** Raised surface. */
  surface: t('#FBFCFB', '#13221D'),
  /** Recessed surface: code, tables. */
  well: t('#E1E8E4', '#091210'),
  /** The hero field: the sage the site has always had. */
  field: t('#B9C6C0', '#152822'),
  line: t('#CBD5D0', '#25382F'),
  lineStrong: t('#93A49C', '#456055'),

  ink: t('#0E201B', '#E8F0EC'),
  mist: t('#3A4D46', '#B2C2BB'),
  fog: t('#54675F', '#8DA198'),

  lamp: t(LAMP, LAMP),
  /** Text and marks on top of the lamp colour. */
  onLamp: t('#0E201B', '#0E201B'),
  /** The lamp hue when it has to be small text. */
  lampText: t('#7A4B00', '#FFC24D'),
  /** Text on the hero field. */
  onField: t('#0E201B', '#E8F0EC'),
  onFieldMist: t('#23382F', '#B2C2BB'),

  /** The Pyreon panel is pine in both themes. */
  pine: t('#10271F', '#10271F'),
  pineRaised: t('#183429', '#183429'),
  pineLine: t('#2C4A3E', '#2C4A3E'),
  onPine: t('#EAF1ED', '#EAF1ED'),
  onPineMist: t('#A9BDB4', '#A9BDB4'),

  selection: t('rgba(255,178,26,.45)', 'rgba(255,178,26,.35)'),
  shadow: t('0 24px 48px -24px rgba(14,32,27,.28)', '0 24px 48px -20px rgba(0,0,0,.7)'),
} as const satisfies Record<string, Tone>

export type ColorKey = keyof typeof color

export const font = {
  display:
    "var(--pyreon-font-funnel-display, 'Funnel Display'), 'Funnel Display Fallback', ui-sans-serif, system-ui, sans-serif",
  sans: "var(--pyreon-font-funnel-sans, 'Funnel Sans'), 'Funnel Sans Fallback', ui-sans-serif, system-ui, sans-serif",
  mono: "var(--pyreon-font-geist-mono, 'Geist Mono'), 'Geist Mono Fallback', ui-monospace, SFMono-Regular, Menlo, monospace",
} as const

export const breakpoints = { xs: 0, sm: 576, md: 768, lg: 1024, xl: 1280 } as const

/** Spacing in px, on a 4px grid. */
export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 48,
  8: 64,
  9: 96,
  10: 128,
} as const

export type SpaceKey = keyof typeof space

export const radius = { small: 6, control: 10, panel: 20, pill: 999 } as const

export const layout = {
  max: 1200,
  prose: 700,
  gutter: { xs: 20, md: 40 },
  tap: 44,
} as const

/** Fluid display sizes: clamp(min px, vw, max px). */
const clamp = (min: number, vw: number, max: number) => `clamp(${min}px, ${vw}vw, ${max}px)`

export const type = {
  hero: { fontSize: clamp(32, 10.6, 124), lineHeight: 0.94, letterSpacing: '-.045em' },
  page: { fontSize: clamp(40, 6, 84), lineHeight: 0.98, letterSpacing: '-.04em' },
  section: { fontSize: clamp(30, 3.9, 52), lineHeight: 1.04, letterSpacing: '-.032em' },
  item: { fontSize: clamp(24, 2.4, 32), lineHeight: 1.1, letterSpacing: '-.022em' },
  card: { fontSize: 20, lineHeight: 1.25, letterSpacing: '-.012em' },
  lede: { fontSize: clamp(18, 1.6, 21), lineHeight: 1.5 },
  body: { fontSize: 17, lineHeight: 1.6 },
  small: { fontSize: 15, lineHeight: 1.55 },
  caption: { fontSize: 13.5, lineHeight: 1.5 },
  code: { fontSize: 13.5, lineHeight: 1.7 },
} as const

export const motion = {
  hover: '160ms cubic-bezier(.2,.7,.2,1)',
} as const

const vars = (mode: keyof Tone) =>
  (Object.keys(color) as ColorKey[]).map((k) => `--c-${k}:${color[k][mode]}`).join(';')

/** The tokens as custom properties, for the islands' plain stylesheet and markdown prose. */
export const cssVars = `:root{--f-display:${font.display};--f-sans:${font.sans};--f-mono:${font.mono};${vars('light')}}[data-theme=dark]{${vars('dark')}}`

/** The small object `<PyreonUI>` receives; the kit imports everything above directly. */
export const siteTheme = {
  rootSize: 16,
  breakpoints,
  fontFamily: { base: font.sans, mono: font.mono },
} as const
