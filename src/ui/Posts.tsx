import { For } from '@pyreon/core'
import { formatDate } from '@pyreon/format'

import { breakpoints, font, radius, space, type as t } from '~/theme/tokens'

import { el, focusRing, type LinkAttrs, tone, txt } from './bases'
import { Copy, Heading, Ruled, Stack } from './kit'

export interface PostLink {
  title: string
  href: string
  /** `YYYY-MM-DD` */
  date: string
  description?: string | undefined
}

const PostRow = el
  .config({ name: 'PostRow' })
  .attrs<LinkAttrs>({ tag: 'a', block: true })
  .theme((_t, m) => ({
    display: 'grid',
    gap: space[2],
    paddingTop: space[5],
    paddingBottom: space[5],
    color: 'inherit',
    textDecoration: 'none',
    borderRadius: radius.small,
    gridTemplateColumns: 'minmax(0, 1fr)',
    focus: focusRing(m),
    extendCss: `@media (min-width: ${breakpoints.md}px) { grid-template-columns: 150px minmax(0, 1fr); column-gap: ${space[6]}px; align-items: baseline; } &:hover h2, &:hover h3 { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .18em; text-decoration-color: ${tone(m, 'lamp')}; }`,
  }))

const Day = txt
  .config({ name: 'Day' })
  .attrs({ tag: 'span' })
  .theme((_t, m) => ({ ...t.small, fontFamily: font.sans, color: tone(m, 'fog') }))

export const showDate = (date: string) => formatDate(date, { locale: 'en-GB', dateStyle: 'medium' })

/** Posts as rows: the date, then the title and its one-sentence description. */
export function PostRows(props: { posts: readonly PostLink[]; level?: 'h2' | 'h3' }) {
  return (
    <Ruled>
      <For
        each={props.posts}
        by={(p) => p.href}
      >
        {(p) => (
          <li>
            <PostRow href={p.href}>
              <Day>
                <time datetime={p.date}>{showDate(p.date)}</time>
              </Day>
              <Stack size="g2">
                <Heading
                  tag={props.level ?? 'h3'}
                  size={p.description ? 'item' : 'card'}
                >
                  {p.title}
                </Heading>
                {p.description ? <Copy state="mist">{p.description}</Copy> : null}
              </Stack>
            </PostRow>
          </li>
        )}
      </For>
    </Ruled>
  )
}
