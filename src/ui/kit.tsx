import { splitProps } from '@pyreon/core'

import { breakpoints, font, layout, radius, space, type SpaceKey, type as t } from '~/theme/tokens'

import { ANCHOR, el, focusRing, type LinkAttrs, tone, txt } from './bases'

const up = (bp: keyof typeof breakpoints) => `@media (min-width: ${breakpoints[bp]}px)`

/** Centred column with the page gutter. */
export const Wrap = el
  .config({ name: 'Wrap' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme(() => ({
    width: '100%',
    maxWidth: layout.max + layout.gutter.md * 2,
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: { xs: layout.gutter.xs, md: layout.gutter.md },
    paddingRight: { xs: layout.gutter.xs, md: layout.gutter.md },
  }))

/** Vertical rhythm of a page. `pine` and `lamp` are the two full-bleed fields. */
export const Section = el
  .config({ name: 'Section' })
  .attrs({ tag: 'section', block: true, contentAlignX: 'block' })
  .theme(() => ({
    paddingTop: { xs: space[8], md: space[9], lg: space[10] },
    paddingBottom: { xs: space[8], md: space[9], lg: space[10] },
  }))
  .states((_t, m) => ({
    pine: { backgroundColor: tone(m, 'pine'), color: tone(m, 'onPine') },
    lamp: { backgroundColor: tone(m, 'lamp'), color: tone(m, 'onLamp') },
  }))
  .sizes(() => ({
    page: {
      paddingTop: { xs: space[7], md: space[8] },
      paddingBottom: { xs: space[7], md: space[8] },
    },
    flush: { paddingTop: 0 },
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

const gapOf = (k: SpaceKey) => ({ gap: space[k] })

const gaps = () =>
  Object.fromEntries((Object.keys(space) as unknown as SpaceKey[]).map((k) => [`g${k}`, gapOf(k)]))

/** Children in a column; `size="g5"` is a gap of `space[5]`. */
export const Stack = el
  .config({ name: 'Stack' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme(() => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    minWidth: 0,
  }))
  .sizes(gaps)

/** Children in a wrapping row. */
export const Row = el
  .config({ name: 'Row' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
    minWidth: 0,
  }))
  .sizes(gaps)

/** A section's heading on the left and its content on the right, from the lg breakpoint. */
export const Split = el
  .config({ name: 'Split' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space[6],
    extendCss: `${up('lg')} { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); column-gap: ${space[8]}px; }`,
  }))
  .variants(() => ({
    even: {
      extendCss: `${up('lg')} { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: ${space[8]}px; }`,
    },
  }))

/** Two columns from the md breakpoint. */
export const Columns = el
  .config({ name: 'Columns' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    extendCss: `${up('md')} { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: ${space[7]}px; }`,
  }))

export const Heading = txt
  .config({ name: 'Heading' })
  .attrs({ tag: 'h2' })
  .theme(() => ({
    fontFamily: font.display,
    fontWeight: 600,
    margin: 0,
    color: 'inherit',
    extendCss: 'text-wrap: balance;',
  }))
  .sizes(() => ({ hero: t.hero, page: t.page, section: t.section, item: t.item, card: t.card }))

export const Copy = txt
  .config({ name: 'Copy' })
  .attrs({ tag: 'p' })
  .theme(() => ({ margin: 0, fontFamily: font.sans, extendCss: 'text-wrap: pretty;', ...t.body }))
  .states((_t, m) => ({
    mist: { color: tone(m, 'mist') },
    fog: { color: tone(m, 'fog') },
    field: { color: tone(m, 'onFieldMist') },
    pine: { color: tone(m, 'onPineMist') },
  }))
  .sizes(() => ({ lede: { ...t.lede, maxWidth: 640 }, small: t.small, caption: t.caption }))

/** An anchor that reads as a link: always underlined, in the surrounding colour. */
export const TextLink = txt
  .config({ name: 'TextLink' })
  .attrs<LinkAttrs>({ tag: ANCHOR })
  .theme((_t, m) => ({
    color: 'inherit',
    fontWeight: 500,
    textDecoration: 'underline',
    borderRadius: 2,
    focus: focusRing(m),
    extendCss:
      'text-decoration-thickness: 1px; text-underline-offset: 0.22em; transition: text-decoration-thickness 160ms; &:hover { text-decoration-thickness: 2px; }',
  }))

export const Button = el
  .config({ name: 'Button' })
  .attrs<LinkAttrs>({
    tag: 'a',
    contentDirection: 'inline',
    contentAlignX: 'center',
    contentAlignY: 'center',
  })
  .theme((_t, m) => ({
    display: 'inline-flex',
    minHeight: 48,
    paddingLeft: 22,
    paddingRight: 22,
    borderRadius: radius.control,
    fontFamily: font.sans,
    fontSize: 16,
    fontWeight: 600,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    border: '1.5px solid transparent',
    focus: focusRing(m),
    extendCss:
      'line-height: 1; transition: background-color 160ms, border-color 160ms, color 160ms;',
  }))
  .states((_t, m) => ({
    solid: {
      backgroundColor: tone(m, 'ink'),
      color: tone(m, 'bg'),
      hover: { backgroundColor: tone(m, 'lamp'), color: tone(m, 'onLamp') },
    },
    outline: {
      borderColor: 'currentColor',
      color: 'inherit',
      hover: { backgroundColor: tone(m, 'ink'), borderColor: tone(m, 'ink'), color: tone(m, 'bg') },
    },
    lamp: {
      backgroundColor: tone(m, 'lamp'),
      color: tone(m, 'onLamp'),
      hover: { backgroundColor: tone(m, 'onPine') },
    },
    pine: {
      borderColor: tone(m, 'onPineMist'),
      color: tone(m, 'onPine'),
      hover: {
        backgroundColor: tone(m, 'onPine'),
        borderColor: tone(m, 'onPine'),
        color: tone(m, 'pine'),
      },
    },
  }))

/** A list whose rows are separated by hairlines. */
export const Ruled = el
  .config({ name: 'Ruled' })
  .attrs({ tag: 'ul', block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    listStyle: 'none',
    margin: 0,
    padding: 0,
    extendCss: `& > li { border-top: 1px solid ${tone(m, 'line')}; } & > li:last-child { border-bottom: 1px solid ${tone(m, 'line')}; }`,
  }))
  .states((_t, m) => ({
    pine: {
      extendCss: `& > li { border-top: 1px solid ${tone(m, 'pineLine')}; } & > li:last-child { border-bottom: 1px solid ${tone(m, 'pineLine')}; }`,
    },
  }))
