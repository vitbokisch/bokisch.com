import { el, focusRing, type LinkAttrs, metal, up } from './base'
import { Stack } from './layout'

/** A bordered surface. */
export const Card = el
  .config({ name: 'Card' })
  .theme((t) => ({
    position: 'relative',
    height: '100%',
    minWidth: 0,
    padding: { xs: t.spacing.l, md: t.spacing.xl },
    overflow: 'hidden',
    borderRadius: t.radius.card,
    border: '1px solid',
    borderColor: t.color.line,
    backgroundColor: t.color.surface,
    boxShadow: t.effect.cardShadow,
  }))
  .sizes((t) => ({
    small: { padding: t.spacing.l },
    /** For a child that brings its own padding. */
    flush: { padding: 0 },
    panel: {
      padding: { xs: t.spacing.l, md: t.spacing.xxl },
      borderRadius: { xs: t.radius.card, md: t.radius.panel },
    },
  }))
  .variants((t) => ({
    /** Dark metal. Put `data-theme="graphite"` on it, so that the text inside follows. */
    graphite: {
      borderColor: t.color.line,
      overflow: 'clip',
      backgroundColor: t.color.bg,
      color: t.color.ink,
      extendCss: metal(t),
    },
  }))

/** A card that is one link. */
export const CardLink = Card.config({ name: 'CardLink' })
  .attrs<LinkAttrs>({ tag: 'a' })
  .theme((t) => ({
    display: 'block',
    color: 'inherit',
    textDecoration: 'none',
    transition: 'border-color 200ms, transform 200ms, background-color 200ms',
    hover: { borderColor: t.color.lineStrong },
    focus: focusRing(t),
  }))
  .variants({
    /** No box: the picture on top is the card. */
    plain: {
      border: 'none',
      borderRadius: 0,
      backgroundColor: 'transparent',
      boxShadow: 'none',
      overflow: 'visible',
    },
  })
  .states((t) => ({
    /** The one most people want. */
    featured: {
      backgroundColor: t.color.solid,
      borderColor: t.color.solid,
      extendCss: `& span, & p { color: ${t.color.onSolid}; }`,
      hover: { backgroundColor: t.color.solidHover, borderColor: t.color.solidHover },
    },
  }))

/** The text under the picture of a `plain` card. */
export const CardBody = Stack.config({ name: 'CardBody' }).theme((t) => ({
  gap: t.spacing.s,
  paddingTop: t.spacing.l,
}))

/** Cells divided by hairlines inside one rounded frame. */
export const Cells = el
  .config({ name: 'Cells' })
  .attrs({ tag: 'ul' })
  .theme((t) => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: 1,
    margin: 0,
    padding: 0,
    overflow: 'hidden',
    listStyle: 'none',
    borderRadius: t.radius.card,
    border: '1px solid',
    borderColor: t.color.line,
    // The hairlines are this colour showing through the 1px gaps.
    backgroundColor: t.color.line,
    boxShadow: t.effect.cardShadow,
  }))
  .params({ columns: (n: number) => ({ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }) })

/** One link in `Cells`. */
export const CellLink = el
  .config({ name: 'CellLink' })
  .attrs<LinkAttrs>({ tag: 'a' })
  .theme((t) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: t.spacing.s,
    height: '100%',
    padding: { xs: t.spacing.l, md: 28 },
    color: 'inherit',
    textDecoration: 'none',
    backgroundColor: t.color.surface,
    transition: 'background-color 200ms',
    hover: { backgroundColor: t.color.raised },
    focus: { ...focusRing(t), outlineOffset: '-3px' },
  }))
  .params({ span: (n: number) => ({ gridColumn: `span ${n}` }) })

/** A list with hairlines between its rows. */
export const Rows = el
  .config({ name: 'Rows' })
  .attrs({ tag: 'ul' })
  .theme((t) => ({
    margin: 0,
    padding: 0,
    listStyle: 'none',
    extendCss: `& > li { border-top: 1px solid ${t.color.line}; } & > li:last-child { border-bottom: 1px solid ${t.color.line}; }`,
  }))

/** One link in `Rows`: a date or label, then what it is about. */
export const RowLink = el
  .config({ name: 'RowLink' })
  .attrs<LinkAttrs>({ tag: 'a' })
  .theme((t) => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: t.spacing.xxs,
    paddingTop: 18,
    paddingBottom: 18,
    color: 'inherit',
    textDecoration: 'none',
    borderRadius: t.radius.small,
    focus: focusRing(t),
    extendCss: `${up(t, 'md')} { grid-template-columns: 140px minmax(0, 1fr); align-items: baseline; } & h3 { transition: color 160ms, translate 420ms cubic-bezier(.16, 1, .3, 1); } &:hover h3 { color: ${t.color.accent}; translate: 6px 0; }`,
  }))
  .sizes((t) => ({
    small: { paddingTop: 12, paddingBottom: 12 },
    /** A label too long for the narrow column. */
    wide: {
      extendCss: `${up(t, 'md')} { grid-template-columns: 260px minmax(0, 1fr); align-items: baseline; }`,
    },
    /** Label, name, description. */
    large: {
      gap: t.spacing.s,
      paddingTop: { xs: t.spacing.l, md: t.spacing.xl },
      paddingBottom: { xs: t.spacing.l, md: t.spacing.xl },
      extendCss: `${up(t, 'md')} { grid-template-columns: 140px minmax(0, 6fr) minmax(0, 7fr); align-items: baseline; } & h3 { transition: color 160ms, translate 420ms cubic-bezier(.16, 1, .3, 1); } &:hover h3 { color: ${t.color.accent}; translate: 6px 0; }`,
    },
  }))

/**
 * A project on display: one dark panel, ruled into cells, on either theme.
 * Inside it the project may wear its own colours.
 */
export const Exhibit = el
  .config({ name: 'Exhibit' })
  .attrs({ 'data-theme': 'dark' } as Record<string, unknown>)
  .theme((t) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
    gap: 1,
    // Not `hidden`: the bars inside follow the page's scroll position.
    overflow: 'clip',
    borderRadius: { xs: t.radius.card, md: t.radius.panel },
    border: '1px solid',
    borderColor: t.color.line,
    // The rules are this colour showing through the 1px gaps.
    backgroundColor: t.color.line,
    color: t.color.ink,
  }))

/** One cell of an `Exhibit`. */
export const ExhibitCell = el
  .config({ name: 'ExhibitCell' })
  .theme((t) => ({
    minWidth: 0,
    padding: t.layout.inset,
    backgroundColor: t.color.surface,
  }))
  .params({ span: (n: number) => ({ gridColumn: `span ${n}` }) })
  .variants({ flush: { padding: 0 } })
