import { el } from './base'

/** A short fact in a box. */
export const Chip = el
  .config({ name: 'Chip' })
  .attrs({
    tag: 'span',
    block: false,
    contentDirection: 'inline',
    contentAlignY: 'center',
    contentAlignX: 'left',
  })
  .theme((t) => ({
    display: 'inline-flex',
    gap: 8,
    minHeight: 34,
    paddingLeft: 12,
    paddingRight: 12,
    borderRadius: t.radius.small,
    border: '1px solid',
    borderColor: t.color.line,
    backgroundColor: t.color.surface,
    color: t.color.mist,
    fontFamily: t.font.sans,
    fontSize: 14.5,
    fontWeight: t.weight.medium,
    lineHeight: 1.2,
  }))
