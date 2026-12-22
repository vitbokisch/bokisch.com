import { For } from '@pyreon/core'

import { el, txt } from './base'
import { Copy } from './type'

/** A number set as display type. */
export const Numeral = txt
  .config({ name: 'Numeral' })
  .attrs({ tag: 'span' })
  .theme((t) => ({
    display: 'block',
    fontFamily: t.font.sans,
    fontWeight: t.weight.medium,
    color: t.color.strong,
    ...t.text.stat,
  }))
  .sizes((t) => ({ medium: t.text.stat, large: t.text.numeral }))
  /** The figure that a better one replaced. */
  .states((t) => ({ past: { color: t.color.fog } }))

const StatBox = el.config({ name: 'StatBox' }).theme((t) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  gap: t.spacing.s,
  paddingTop: t.spacing.l,
  borderTop: '1px solid',
  borderColor: t.color.line,
}))

interface StatProps {
  value: string
  label: string
  size?: 'medium' | 'large'
}

/** A number and what it counts. */
export function Stat(props: StatProps) {
  return (
    <StatBox>
      <Numeral size={props.size ?? 'medium'}>{props.value}</Numeral>
      <Copy
        size="small"
        state="mist"
      >
        {props.label}
      </Copy>
    </StatBox>
  )
}

const Row = el.config({ name: 'MeterRow' }).theme((t) => ({
  display: 'grid',
  gridTemplateColumns: '64px minmax(0, 1fr)',
  gap: t.spacing.s,
  extendCss: 'align-items: center;',
}))

const Track = el.config({ name: 'MeterTrack' }).theme((t) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'flex-start',
  gap: t.spacing.xs,
  extendCss: 'align-items: center;',
}))

const Bar = el
  .config({ name: 'MeterBar' })
  .attrs({ tag: 'span' })
  .theme((t) => ({
    height: 14,
    borderRadius: 4,
    backgroundColor: t.color.bar,
    extendCss:
      'align-self: center; transform-origin: 0 50%; @media screen and (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) { animation: grow-x cubic-bezier(.2, .7, .2, 1) backwards; animation-timeline: view(); animation-range: entry 100% cover 45%; } }',
  }))
  .params({ share: (n: number) => ({ width: `calc((100% - 72px) * ${n})` }) })
  .states((t) => ({ accent: { backgroundColor: t.color.accent } }))
  .tones((t) => ({
    ember: { backgroundImage: t.effect.emberFill },
  }))

export interface Measure {
  label: string
  value: number
  tone?: 'ember'
  /** The bar to look at. */
  accent?: boolean
}

/** Values as bars on one scale. */
export function Meter(props: { items: readonly Measure[]; unit?: string }) {
  const max = Math.max(...props.items.map((i) => i.value))

  return (
    <div>
      <For
        each={props.items}
        by={(i) => i.label}
      >
        {(i) => (
          <Row>
            <Copy
              size="small"
              state={i.tone || i.accent ? 'strong' : 'mist'}
            >
              {i.label}
            </Copy>
            <Track>
              <Bar
                share={i.value / max}
                tone={i.tone}
                state={i.accent ? 'accent' : undefined}
              />
              <Copy
                variant="mono"
                state={i.tone || i.accent ? 'strong' : 'fog'}
                tag="span"
              >
                {i.value.toLocaleString('en')} {props.unit}
              </Copy>
            </Track>
          </Row>
        )}
      </For>
    </div>
  )
}
