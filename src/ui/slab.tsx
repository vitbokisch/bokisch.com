import { el } from './base'

/** How far the slab leans, in degrees. */
const LEAN = 14

/**
 * A slab of brushed metal behind the portrait. It stands on the parent's lower edge
 * and is lower than the head, which looks out over the top.
 */
export const Slab = el
  .config({ name: 'Slab' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    position: 'absolute',
    bottom: 0,
    left: '2%',
    /** Narrower on a phone, where its corner would touch the edge of the screen. */
    width: { xs: '80%', md: '86%' },
    height: '81%',
    borderRadius: '22px 22px 0 0',
    pointerEvents: 'none',
    backgroundImage: t.effect.slab,
    boxShadow: t.effect.slabEdge,
    extendCss: `transform: skewX(-${LEAN}deg); transform-origin: 50% 100%; @media screen and (prefers-reduced-motion: no-preference) { animation: rise 1.3s cubic-bezier(.16, 1, .3, 1) backwards; }`,
  }))
