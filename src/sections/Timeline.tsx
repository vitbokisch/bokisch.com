import { For } from '@pyreon/core'

import { type Role, yearsOf } from '~/content/work'
import { Copy, el, Heading, Stack, TextLink } from '~/ui'

const Line = el
  .config({ name: 'Timeline' })
  .attrs({ tag: 'ol' })
  .theme((t) => ({
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: t.spacing.xxl,
    margin: 0,
    padding: 0,
    paddingLeft: { xs: 26, md: 40 },
    listStyle: 'none',
    extendCss: `&::before { content: ''; position: absolute; left: 5px; top: 12px; bottom: 0; width: 1px; background: ${t.color.lineStrong}; } @media screen and (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) { &::after { content: ''; position: absolute; left: 5px; top: 12px; bottom: 0; width: 1px; background: ${t.color.spark}; transform-origin: 50% 0; animation: grow-y linear both; animation-timeline: view(); animation-range: entry 45% exit 45%; } } }`,
  }))

const Entry = el
  .config({ name: 'TimelineEntry' })
  .attrs({ tag: 'li' })
  .theme((t) => ({
    position: 'relative',
    extendCss: `&::before { content: ''; position: absolute; left: -26px; top: 8px; width: 11px; height: 11px; border-radius: 50%; background: ${t.color.spark}; box-shadow: 0 0 0 5px ${t.color.bg}; } @media (min-width: 768px) { &::before { left: -40px; } } @media print { break-inside: avoid; }`,
  }))

const Points = el
  .config({ name: 'Points' })
  .attrs({ tag: 'ul' })
  .theme((t) => ({
    display: 'grid',
    gap: t.spacing.xs,
    margin: 0,
    paddingLeft: 18,
    listStyle: 'disc',
    maxWidth: 680,
    color: t.color.mist,
    ...t.text.body,
    extendCss: `& li::marker { color: ${t.color.lineStrong}; }`,
  }))

/** One job: the years, what the company is, and the work. */
function RoleEntry(props: { role: Role }) {
  const r = props.role

  return (
    <Entry id={r.id}>
      <Stack gap="s">
        <Stack gap="xxs">
          <Copy
            size="small"
            state="fog"
          >
            {yearsOf(r)}
            {r.terms ? `, ${r.terms}` : ''}
          </Copy>
          <Heading
            tag="h3"
            size="title"
          >
            {r.href ? <TextLink href={r.href}>{r.company}</TextLink> : r.company}
          </Heading>
          <Copy state="strong">{r.title}</Copy>
        </Stack>
        <Copy
          size="small"
          state="fog"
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

/** Roles along a line, newest first. */
export function Timeline(props: { roles: readonly Role[] }) {
  return (
    <Line data-reveal-each>
      <For
        each={props.roles}
        by={(r) => r.id}
      >
        {(r) => <RoleEntry role={r} />}
      </For>
    </Line>
  )
}
