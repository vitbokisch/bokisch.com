import { el } from './base'

/** Studio light behind the top of a page. */
export const Backdrop = el
  .config({ name: 'Backdrop' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme({ position: 'absolute', pointerEvents: 'none' })
  .variants((t) => ({
    /** Fills its section: the hero. */
    studio: { inset: 0, backgroundImage: t.effect.studio },
    /** Falls from the top edge and fades out: every other page. */
    sweep: { top: 0, left: 0, right: 0, height: 620, backgroundImage: t.effect.sweep },
  }))
