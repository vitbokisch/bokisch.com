import rowSource from 'virtual:snippet/src/islands/PriceRow.tsx'

import { PriceDemo } from '~/islands'
import { breakpoints, font, radius, space, type as t } from '~/theme/tokens'

import { el, tone } from './bases'
import { Copy, Stack } from './kit'

const Pair = el
  .config({ name: 'DemoPair' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'grid',
    gap: space[7],
    gridTemplateColumns: 'minmax(0, 1fr)',
    extendCss: `@media (min-width: ${breakpoints.lg}px) { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); column-gap: ${space[8]}px; }`,
  }))

const Code = el
  .config({ name: 'Code' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    display: 'block',
    backgroundColor: tone(m, 'pineRaised'),
    borderRadius: radius.panel,
    minWidth: 0,
    extendCss: `& pre { margin: 0; padding: 24px; overflow-x: auto; background: none !important; font-family: ${font.mono}; font-size: ${t.code.fontSize}px; line-height: ${t.code.lineHeight}; tab-size: 2; } & code { font: inherit; } & pre:focus-visible { outline: 3px solid ${tone(m, 'lamp')}; outline-offset: -3px; border-radius: ${radius.panel}px; }`,
  }))

/** The live rows on the left and, on the right, the file they are running. */
export function PyreonDemo() {
  return (
    <Pair>
      <PriceDemo />
      <Stack size="g4">
        <Code dangerouslySetInnerHTML={{ __html: rowSource }} />
        <Copy
          state="pine"
          size="small"
        >
          The component behind each row, exactly as this page runs it. It has no dependency array,
          no memo and no state hook: the price is a signal, and only the text that reads it changes.
        </Copy>
      </Stack>
    </Pair>
  )
}
