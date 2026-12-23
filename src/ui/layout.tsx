import { splitProps } from '@pyreon/core'

import type { SpacingKey } from '~/theme/theme'

import { el } from './base'

/** Vertical rhythm of a page. */
export const Section = el
  .config({ name: 'Section' })
  .attrs({ tag: 'section' })
  .theme((t) => ({
    position: 'relative',
    paddingTop: { xs: t.spacing.huge, md: t.spacing.vast },
    paddingBottom: { xs: t.spacing.huge, md: t.spacing.vast },
  }))
  .sizes((t) => ({
    /** The first one on a page: it starts under the floating header. */
    page: {
      paddingTop: { xs: 124, md: 168 },
      paddingBottom: { xs: t.spacing.huge, md: t.spacing.vast },
    },
    /** The hero sets its own space, in proportion to its width. */
    hero: { paddingTop: { xs: 96, md: 120, xl: 84 } },
    /** Follows a section that ends without space of its own. */
    near: { paddingTop: { xs: t.spacing.xxl, md: t.spacing.huge } },
    /** Belongs to the section above it. */
    follow: { paddingTop: 0 },
  }))
  .multiple((t) => ({
    /** Whatever ends the section brings its own edge. */
    flush: { paddingBottom: 0 },
    /** The next section continues this one. */
    tight: { paddingBottom: { xs: t.spacing.xxl, md: 72 } },
    clip: { overflow: 'hidden' },
  }))

/** The centred column with the page gutter. */
export const Wrap = el.config({ name: 'Wrap' }).theme((t) => ({
  position: 'relative',
  width: '100%',
  maxWidth: t.layout.max + t.spacing.xl * 2,
  marginLeft: 'auto',
  marginRight: 'auto',
  paddingLeft: { xs: t.spacing.m, md: t.spacing.xl },
  paddingRight: { xs: t.spacing.m, md: t.spacing.xl },
}))

/** A section with its content in the centred column. */
export function Band(props: Parameters<typeof Section>[0]) {
  const [own, rest] = splitProps(props, ['children'])

  return (
    <Section {...rest}>
      <Wrap>{own.children}</Wrap>
    </Section>
  )
}

/** Children in a column. */
export const Stack = el
  .config({ name: 'Stack' })
  .theme(() => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    minWidth: 0,
  }))
  .params({ gap: (key: SpacingKey, t) => ({ gap: t.spacing[key] }) })
  .multiple((t) => ({
    prose: { maxWidth: t.layout.prose },
    /** Take the height of the grid row and push the last child to the bottom. */
    fill: { height: '100%', justifyContent: 'space-between' },
  }))

/** Children in a wrapping row. */
export const Cluster = el
  .config({ name: 'Cluster' })
  .theme((t) => ({
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: t.spacing.s,
    minWidth: 0,
  }))
  .params({ gap: (key: SpacingKey, t) => ({ gap: t.spacing[key] }) })
  .multiple({
    /** To both ends of the row. Each child keeps its own width. */
    spread: { justifyContent: 'space-between', extendCss: '& > * { width: auto; }' },
    baseline: { alignItems: 'baseline' },
  })

const columns = (n: number) => (n === 1 ? 'minmax(0, 1fr)' : `repeat(${n}, minmax(0, 1fr))`)

/** Equal columns, or twelve of them when the children set their own `span`. */
export const Grid = el
  .config({ name: 'Grid' })
  .theme((t) => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: { xs: t.spacing.s, md: t.spacing.m },
  }))
  .params({
    columns: (n: number) => ({ gridTemplateColumns: columns(n) }),
    gap: (key: SpacingKey, t) => ({ gap: t.spacing[key] }),
    rowGap: (key: SpacingKey, t) => ({ rowGap: t.spacing[key] }),
  })
  .variants((t) => ({
    /** A heading on the left, what it introduces on the right. */
    split: {
      gap: { xs: t.spacing.l, lg: t.spacing.huge },
      gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 7fr) minmax(0, 5fr)' },
    },
  }))
  .multiple({ bottom: { alignItems: 'end' }, list: { listStyle: 'none', margin: 0, padding: 0 } })

/** A grid child that takes `span` of the grid's columns. */
export const Cell = el
  .config({ name: 'Cell' })
  .theme(() => ({ minWidth: 0 }))
  .params({ span: (n: number) => ({ gridColumn: `span ${n}` }) })
