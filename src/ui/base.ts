import { Element, Text } from '@pyreon/elements'
import rocketstyle from '@pyreon/rocketstyle'
import { type ITheme, makeItResponsive, styles } from '@pyreon/unistyle'

import type { SiteTheme } from '~/theme/theme'

/**
 * `el` and `txt`: the two bases that every component in the design system
 * extends. Four axes, the same everywhere:
 *
 *   size     how big it is
 *   variant  what shape it takes
 *   state    how much it stands out
 *   tone     whose colour it wears, inside an `Exhibit`: `ember` is Pyreon's
 *
 * `hover`, `focus` and `active` objects in a theme slice become `:hover`,
 * `:focus-visible` and `:active`. `extendCss` is for selectors and at-rules only.
 */
const rs = rocketstyle({
  useBooleans: false,
  dimensions: {
    sizes: 'size',
    variants: 'variant',
    states: 'state',
    tones: 'tone',
    multiple: { propName: 'multiple', multi: true },
  },
}).withTheme<SiteTheme>()

// Theme slices are checked against unistyle's property names.
declare module '@pyreon/rocketstyle' {
  interface StylesDefault extends ITheme {}
}

/**
 * Dark metal behind whatever the element holds. The metal is wider than its frame and
 * slides with the scroll position, so its light moves. `clip`, not `hidden`: a hidden
 * overflow makes a scroll container, and the scroll timeline would listen to that.
 */
export const metal = (t: SiteTheme) =>
  `isolation: isolate; overflow: clip; &::before { content: ''; position: absolute; z-index: -1; inset: 0 -30%; background: ${t.effect.graphite}; } @media screen and (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) { &::before { animation: metal-light linear both; animation-timeline: view(); } } }`

type Slice = Record<string, unknown>

const PSEUDO = { hover: '&:hover', focus: '&:focus-visible', active: '&:active' } as const

const isGrid = (display: unknown): boolean =>
  display === 'grid' ||
  (typeof display === 'object' && display !== null && Object.values(display).includes('grid'))

// rocketstyle types `css` loosely, and unistyle wants its own; this is the one place they meet.
const rules = (css: any, resolved: Slice = {}) => {
  const { hover, focus, active, ...rest } = resolved
  const responsive = (theme: Slice) => makeItResponsive({ theme: theme as never, styles, css })
  const pseudo = { hover, focus, active } as Record<keyof typeof PSEUDO, Slice | undefined>

  return css`
    ${isGrid(rest['display']) ? 'align-items: stretch; justify-items: stretch; align-content: start; justify-content: stretch;' : ''}
    ${responsive(rest)};
    ${(Object.keys(PSEUDO) as (keyof typeof PSEUDO)[]).map((key) =>
      pseudo[key]
        ? css`
            ${PSEUDO[key]} {
              ${responsive(pseudo[key])};
            }
          `
        : '',
    )}
  `
}

export const el = rs({ name: 'El', component: Element })
  .attrs({ block: true, contentAlignX: 'block', contentAlignY: 'top' })
  .styles(
    (css) => css`
      ${({ $rocketstyle }) => rules(css, $rocketstyle)}
    `,
  )

export const txt = rs({ name: 'Txt', component: Text }).styles(
  (css) => css`
    ${({ $rocketstyle }) => rules(css, $rocketstyle)}
  `,
)

/** The tag of a text link. `Text` renders an anchor, but its `tag` type leaves 'a' out. */
export const ANCHOR = 'a' as 'span'

export type LinkAttrs = {
  href?: string | undefined
  target?: string | undefined
  rel?: string | undefined
  download?: string | boolean | undefined
}

export const focusRing = (t: SiteTheme) => ({
  outlineWidth: '2px',
  outlineStyle: 'solid',
  outlineColor: t.color.accent,
  outlineOffset: '3px',
})

/** From a breakpoint up, for the selectors that `extendCss` holds. */
export const up = (t: SiteTheme, bp: keyof SiteTheme['breakpoints']) =>
  `@media (min-width: ${t.breakpoints[bp]}px)`
