import { el } from './base'

/**
 * The product marks of pyreon.dev, on a 120 grid. `url(#ember)` is the gradient
 * that the page frame defines once (src/shell/Shell.tsx).
 */
const MARKS = {
  pyreon:
    '<circle cx="36" cy="64" r="22" fill="url(#ember)"/><path d="M70 86 L70 42 L70 64 Q70 42 92 42 Q112 42 112 64 L112 86" stroke="currentColor" stroke-width="10" fill="none" stroke-linecap="square"/>',
  reactivity:
    '<circle cx="60" cy="60" r="18" fill="url(#ember)"/><circle cx="60" cy="60" r="34" stroke="currentColor" stroke-width="8" fill="none" opacity=".7"/><circle cx="60" cy="60" r="50" stroke="currentColor" stroke-width="6" fill="none" opacity=".3"/>',
  zero: '<path d="M36 22 H84 L36 98 H84" stroke="currentColor" stroke-width="10" fill="none" stroke-linecap="square"/><circle cx="92" cy="30" r="14" fill="url(#ember)"/>',
  router:
    '<path d="M22 98 V64 C22 46 34 38 50 38 H90" stroke="currentColor" stroke-width="10" fill="none"/><path d="M78 24 L94 38 L78 52" stroke="currentColor" stroke-width="10" fill="none"/><circle cx="22" cy="98" r="12" fill="url(#ember)"/>',
  document:
    '<path d="M28 12 H74 L94 32 V108 H28 Z" stroke="currentColor" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M42 62 H78 M42 84 H66" stroke="currentColor" stroke-width="8"/><circle cx="84" cy="94" r="14" fill="url(#ember)"/>',
  design:
    '<rect x="14" y="14" width="40" height="40" rx="6" stroke="currentColor" stroke-width="10" fill="none"/><path d="M66 106 L86 66 L106 106 Z" stroke="currentColor" stroke-width="10" fill="none" stroke-linejoin="round"/><circle cx="34" cy="86" r="20" fill="url(#ember)"/>',
  charts:
    '<path d="M20 100 H104" stroke="currentColor" stroke-width="10" stroke-linecap="square"/><path d="M30 86 V60 M54 86 V40 M78 86 V70" stroke="currentColor" stroke-width="12" stroke-linecap="square"/><circle cx="96" cy="30" r="14" fill="url(#ember)"/>',
  native:
    '<rect x="34" y="12" width="52" height="96" rx="12" stroke="currentColor" stroke-width="10" fill="none"/><circle cx="60" cy="60" r="14" fill="url(#ember)"/>',
  mcp: '<path d="M20 60 H44 M76 60 H100 M60 20 V44 M60 76 V100" stroke="currentColor" stroke-width="10" stroke-linecap="square"/><circle cx="60" cy="60" r="16" fill="url(#ember)"/>',
  kinetic:
    '<circle cx="34" cy="60" r="10" stroke="currentColor" stroke-width="8" fill="none" opacity=".45"/><circle cx="60" cy="60" r="13" stroke="currentColor" stroke-width="9" fill="none" opacity=".75"/><circle cx="90" cy="60" r="18" fill="url(#ember)"/>',
  primitives:
    '<rect x="14" y="14" width="40" height="40" stroke="currentColor" stroke-width="10" fill="none"/><path d="M66 14 H106 M66 34 H96" stroke="currentColor" stroke-width="10"/><rect x="14" y="70" width="92" height="36" rx="18" stroke="currentColor" stroke-width="10" fill="none"/><circle cx="86" cy="88" r="10" fill="url(#ember)"/>',
  tooling:
    '<path d="M18 102 L58 62" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><path d="M62 32 A26 26 0 1 0 88 58" stroke="currentColor" stroke-width="10" fill="none"/><circle cx="84" cy="34" r="14" fill="url(#ember)"/>',
  /** The mark of this site: a V and the copper dot. */
  site: '<path d="M22 34 L50 90 L78 34" stroke="currentColor" stroke-width="14" fill="none" stroke-linecap="square"/><circle cx="94" cy="80" r="16" fill="var(--c-accent)"/>',
  vitus:
    '<path d="M14 26 H106 L86 54 H34 Z" fill="currentColor"/><path d="M34 62 H86 L71 84 H49 Z" fill="currentColor"/><path d="M49 92 H71 L60 110 Z" fill="var(--c-lime)"/>',
} as const

export type GlyphName = keyof typeof MARKS

const Frame = el
  .config({ name: 'GlyphFrame' })
  .attrs({ tag: 'span', block: false, 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: t.color.strong,
    extendCss: 'flex: none; & svg { width: 100%; height: 100%; }',
  }))
  .sizes({
    small: { width: 26, height: 26 },
    medium: { width: 34, height: 34 },
    // The marks start 14 units in; this lines their edge up with the text below.
    large: { width: 64, height: 64, marginLeft: -7 },
  })

/** A product mark. Decorative: the name always stands next to it. */
export function Glyph(props: { name: GlyphName; size?: 'small' | 'medium' | 'large' }) {
  return (
    <Frame
      size={props.size ?? 'medium'}
      dangerouslySetInnerHTML={{
        __html: `<svg viewBox="0 0 120 120">${MARKS[props.name]}</svg>`,
      }}
    />
  )
}
