import { el } from './base'

/** Light behind the top of a page. It falls from the edge and fades out. */
export const Backdrop = el
  .config({ name: 'Backdrop' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 620,
    pointerEvents: 'none',
    backgroundImage: t.effect.sweep,
  }))
