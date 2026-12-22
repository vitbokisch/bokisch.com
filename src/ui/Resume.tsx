import { For, Show } from '@pyreon/core'

import { type Role, yearsOf } from '~/content/work'
import { breakpoints, font, space, type as t } from '~/theme/tokens'

import { el, tone, txt } from './bases'
import { Copy, Heading, Stack, TextLink } from './kit'

const Entry = el
  .config({ name: 'RoleEntry' })
  .attrs({ tag: 'li', block: true })
  .theme(() => ({
    display: 'grid',
    gap: space[3],
    paddingTop: space[6],
    paddingBottom: space[6],
    gridTemplateColumns: 'minmax(0, 1fr)',
    extendCss: `@media (min-width: ${breakpoints.md}px) { grid-template-columns: 150px minmax(0, 1fr); column-gap: ${space[6]}px; } @media print { break-inside: avoid; }`,
  }))

export const Years = txt
  .config({ name: 'Years' })
  .attrs({ tag: 'p' })
  .theme((_t, m) => ({
    margin: 0,
    ...t.small,
    fontFamily: font.sans,
    fontWeight: 600,
    color: tone(m, 'mist'),
    extendCss: 'font-variant-numeric: tabular-nums;',
  }))

const Points = el
  .config({ name: 'Points' })
  .attrs({ tag: 'ul', block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    display: 'grid',
    gap: space[2],
    margin: 0,
    paddingLeft: 18,
    listStyle: 'disc',
    maxWidth: 680,
    ...t.body,
    fontFamily: font.sans,
    color: tone(m, 'mist'),
    extendCss: `& li::marker { color: ${tone(m, 'lineStrong')}; }`,
  }))

/** One job: the years, what the company is, and the work. */
export function RoleItem(props: { role: Role }) {
  const r = props.role

  return (
    <Entry id={r.id}>
      <Stack>
        <Years>{yearsOf(r)}</Years>
        <Show when={() => r.contract === true}>
          <Copy
            state="fog"
            size="small"
          >
            Contract
          </Copy>
        </Show>
      </Stack>
      <Stack size="g3">
        <Stack size="g1">
          <Heading
            tag="h3"
            size="item"
          >
            {r.href ? <TextLink href={r.href}>{r.company}</TextLink> : r.company}
          </Heading>
          <Copy>{r.title}</Copy>
        </Stack>
        <Copy
          state="fog"
          size="small"
        >
          {r.about}
        </Copy>
        <Points>
          <For
            each={r.points}
            by={(p) => p}
          >
            {(p) => <li>{p}</li>}
          </For>
        </Points>
      </Stack>
    </Entry>
  )
}
