import { el, Glyph } from '~/ui'

import { ART } from './CoverArt'

const Frame = el
  .config({ name: 'Cover' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: t.spacing.s,
    height: { xs: 220, lg: 248 },
    borderRadius: t.radius.card,
    backgroundColor: t.color.raised,
    overflow: 'hidden',
    extendCss:
      '& > * { transition: scale 700ms cubic-bezier(.16, 1, .3, 1); } a:hover > & > * { scale: 1.06; }',
  }))

function Fallback() {
  return (
    <Glyph
      name="site"
      size="large"
    />
  )
}

/** The picture at the top of a post's card, drawn with the kit. */
export function Cover(props: { href: string }) {
  const Art = ART[props.href.split('/').at(-2) ?? ''] ?? Fallback

  return (
    <Frame>
      <Art />
    </Frame>
  )
}
