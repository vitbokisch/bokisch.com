import { For } from '@pyreon/core'

import { el } from './base'
import { Numeral } from './stat'
import { Copy } from './type'

/**
 * My year on GitHub as an engraved arch. `scripts/year-arch.ts` draws it from
 * `github.weeks`: 52 petals, one for each week, January on the left. It is a mask
 * over a gradient, so each theme gives it its own metal. The parent places it.
 */
export const Arch = el
  .config({ name: 'Arch' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    position: 'absolute',
    pointerEvents: 'none',
    backgroundImage: t.effect.engraving,
    extendCss:
      'aspect-ratio: 2 / 1; mask: var(--year) center bottom / 100% 100% no-repeat; @media screen and (prefers-reduced-motion: no-preference) { mask: var(--year) center bottom / 100% 100% no-repeat, conic-gradient(from -90deg at 50% 100%, #000 var(--drawn), transparent calc(var(--drawn) + 14deg)); mask-composite: intersect; animation: draw-year 2.4s 200ms cubic-bezier(.3, .1, .2, 1) backwards; }',
  }))
  .sizes({
    /** Behind the portrait, which stands in the middle of it. */
    hero: { left: '54%', width: '174%', marginLeft: '-87%' },
    /** Rising from the line in the contact section, most of it past the edge. */
    panel: { right: '-16%', bottom: '100%', width: 'min(1000px, 78%)', opacity: 0.5 },
    /** As a chart, as wide as its place. */
    chart: { position: 'relative', width: '100%' },
  })

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Where a month's name stands: inside the arch, at the middle of its month. */
const place = (i: number) => {
  const angle = Math.PI * (1 - (i + 0.5) / MONTHS.length)

  return { x: 600 + 298 * Math.cos(angle), y: 604 - 298 * Math.sin(angle) }
}

const Figure = el
  .config({ name: 'YearFigure' })
  .attrs({ tag: 'figure', role: 'img' } as Record<string, unknown>)
  .theme((t) => ({
    position: 'relative',
    margin: 0,
    borderBottom: '1.5px solid',
    borderColor: t.color.accent,
    extendCss: `& svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } & text { fill: ${t.color.fog}; font: 500 15px ${t.font.sans}; text-anchor: middle; } @media (max-width: 767px) { & svg { display: none; } }`,
  }))

const Caption = el.config({ name: 'YearCaption' }).theme((t) => ({ paddingTop: t.spacing.s }))

const Middle = el.config({ name: 'YearMiddle' }).theme((t) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: { xs: t.spacing.xs, md: t.spacing.xl },
  display: 'flex',
  flexDirection: 'column',
  extendCss: 'align-items: center; text-align: center;',
}))

const Total = Numeral.config({ name: 'YearTotal' }).theme({
  fontSize: { xs: 30, sm: 44, md: 60, lg: 84 },
  lineHeight: 1,
})

/** The arch as a chart, with the months inside it, the total in the middle and a caption below. */
export function YearArch(props: { value: string; label: string; caption: string; alt: string }) {
  return (
    <div>
      <Figure aria-label={props.alt}>
        <Arch size="chart" />
        <svg
          viewBox="0 0 1200 600"
          aria-hidden="true"
        >
          <For
            each={MONTHS}
            by={(m) => m}
          >
            {(m) => {
              const at = place(MONTHS.indexOf(m))
              return (
                <text
                  x={at.x}
                  y={at.y}
                >
                  {m}
                </text>
              )
            }}
          </For>
        </svg>
        <Middle>
          <Total>{props.value}</Total>
          <Copy
            size="small"
            state="mist"
            tag="span"
          >
            {props.label}
          </Copy>
        </Middle>
      </Figure>
      <Caption>
        <Copy
          size="small"
          state="fog"
        >
          {props.caption}
        </Copy>
      </Caption>
    </div>
  )
}
