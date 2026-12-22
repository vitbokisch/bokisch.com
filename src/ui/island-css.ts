import { css } from '@pyreon/styler'
import { styles } from '@pyreon/unistyle'

import { theme } from '~/theme/theme'

import { buttonTheme } from './button'

type Slice = Record<string, unknown>

/** One theme slice as a CSS rule, with its pseudo-states. */
const rule = (selector: string, slice: Slice): string => {
  const { hover, focus, active, ...rest } = slice
  const body = (s: unknown) =>
    String(styles({ theme: s as never, css: css as never, rootSize: theme.rootSize }))

  return [
    `${selector}{${body(rest)}}`,
    hover ? `${selector}:hover{${body(hover)}}` : '',
    focus ? `${selector}:focus-visible{${body(focus)}}` : '',
    active ? `${selector}:active{${body(active)}}` : '',
  ].join('')
}

/**
 * The Button for islands. An island that imported the component would bring
 * rocketstyle, unistyle and styler to the browser with it. This runs while the
 * page is prerendered and writes the same theme slices as plain classes:
 * `class="btn btn--ember btn--small"`.
 */
export const islandCss = (): string => {
  const { base, states, sizes } = buttonTheme(theme)
  const named = (group: Record<string, Slice>) =>
    Object.entries(group).map(([name, slice]) => rule(`.btn--${name}`, slice))

  return `@layer site{${[
    rule('.btn', { ...base, ...sizes.medium }),
    '.btn{display:inline-flex;align-items:center;justify-content:center;background-color:transparent;color:inherit}',
    ...named(states),
    ...named(sizes),
  ].join('')}}`
}
