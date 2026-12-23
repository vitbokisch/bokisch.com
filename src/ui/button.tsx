import type { SiteTheme } from '~/theme/theme'

import { el, focusRing, type LinkAttrs } from './base'

/**
 * The button's look as plain theme slices. `Button` below is the component;
 * src/ui/island-css.ts writes the same slices as `.btn` classes for the
 * islands, so both come from here and cannot drift apart.
 */
export const buttonTheme = (t: SiteTheme) => ({
  base: {
    fontFamily: t.font.sans,
    fontWeight: t.weight.medium,
    lineHeight: 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    borderRadius: t.radius.control,
    border: '1px solid transparent',
    letterSpacing: '-.012em',
    cursor: 'pointer',
    transition:
      'background-color 180ms, border-color 180ms, color 180ms, box-shadow 180ms, transform 180ms',
    focus: focusRing(t),
    active: { transform: 'scale(.98)' },
  },
  states: {
    primary: {
      backgroundColor: t.color.solid,
      color: t.color.onSolid,
      hover: { backgroundColor: t.color.solidHover },
    },
    accent: {
      backgroundColor: t.color.accentFill,
      color: t.color.onAccent,
      hover: { backgroundColor: t.color.accentHover },
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: t.color.lineStrong,
      color: t.color.strong,
      hover: { borderColor: t.color.strong },
    },
  },
  sizes: {
    small: { minHeight: 38, paddingLeft: 15, paddingRight: 15, fontSize: 14.5 },
    medium: { minHeight: 48, paddingLeft: 24, paddingRight: 24, fontSize: 16 },
    large: { minHeight: 56, paddingLeft: 28, paddingRight: 28, fontSize: 18 },
  },
})

export const Button = el
  .config({ name: 'Button' })
  .attrs<LinkAttrs>({
    tag: 'a',
    block: false,
    contentDirection: 'inline',
    contentAlignX: 'center',
    contentAlignY: 'center',
  })
  .theme((t) => ({ display: 'inline-flex', ...buttonTheme(t).base }))
  .states((t) => buttonTheme(t).states)
  .sizes((t) => buttonTheme(t).sizes)
  .attrs({ size: 'medium' } as Record<string, unknown>)
