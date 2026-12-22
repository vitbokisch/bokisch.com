import { Element, Text } from '@pyreon/elements'
import rocketstyle, { type ThemeModeCallback } from '@pyreon/rocketstyle'
import { type ITheme, makeItResponsive, styles } from '@pyreon/unistyle'

import { color, type ColorKey } from '~/theme/tokens'

/**
 * `el` and `txt`: the two rocketstyle bases every kit component extends.
 * `hover` and `focus` objects inside `.theme()` become `:hover` and
 * `:focus-visible` rules; everything else is a normal unistyle theme.
 */
const rs = rocketstyle({ useBooleans: false })

declare module '@pyreon/rocketstyle' {
  interface StylesDefault extends ITheme {}
}

type Slice = Record<string, unknown> | undefined

const has = (slice: Slice): slice is Record<string, unknown> =>
  slice !== undefined && Object.keys(slice).length > 0

const isGrid = (display: unknown): boolean =>
  display === 'grid' ||
  (typeof display === 'object' && display !== null && Object.values(display).includes('grid'))

const split = (theme: Record<string, unknown> = {}) => {
  const { hover, focus, ...rest } = theme

  return { hover: hover as Slice, focus: focus as Slice, rest }
}

export const el = rs({ name: 'El', component: Element }).styles(
  (css) => css`
    ${({ $rocketstyle }) => {
      const s = split($rocketstyle)
      const r = (theme: unknown) =>
        makeItResponsive({ theme: theme as never, styles, css: css as never })

      return css`
        ${isGrid(s.rest.display) ? 'align-items: stretch; justify-items: stretch; align-content: start; justify-content: stretch;' : ''}
        ${r(s.rest)};
        ${
          has(s.hover)
            ? css`
                &:hover {
                  ${r(s.hover)};
                }
              `
            : ''
        };
        ${
          has(s.focus)
            ? css`
                &:focus-visible {
                  ${r(s.focus)};
                }
              `
            : ''
        };
      `
    }}
  `,
)

export const txt = rs({ name: 'Txt', component: Text }).styles(
  (css) => css`
    ${({ $rocketstyle }) => {
      const s = split($rocketstyle)
      const r = (theme: unknown) =>
        makeItResponsive({ theme: theme as never, styles, css: css as never })

      return css`
        ${r(s.rest)};
        ${
          has(s.hover)
            ? css`
                &:hover {
                  ${r(s.hover)};
                }
              `
            : ''
        };
        ${
          has(s.focus)
            ? css`
                &:focus-visible {
                  ${r(s.focus)};
                }
              `
            : ''
        };
      `
    }}
  `,
)

export type ModeFn = ThemeModeCallback

/** A colour token for the current theme (one `var(--px-m-…)` reference). */
export const tone = (m: ModeFn, key: ColorKey): string =>
  m(color[key].light, color[key].dark) as unknown as string

export const focusRing = (m: ModeFn) => ({
  outlineWidth: '3px',
  outlineStyle: 'solid',
  outlineColor: tone(m, 'lamp'),
  outlineOffset: '3px',
})

/** The tag of a text link. `Text` renders an anchor, but its `tag` type leaves 'a' out. */
export const ANCHOR = 'a' as 'span'

export type LinkAttrs = {
  href?: string | undefined
  target?: string | undefined
  rel?: string | undefined
  download?: string | boolean | undefined
}
