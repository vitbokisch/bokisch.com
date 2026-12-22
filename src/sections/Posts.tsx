import { For } from '@pyreon/core'
import { formatDate } from '@pyreon/format'

import { CardBody, CardLink, Copy, Grid, Heading, RowLink, Rows, Stack } from '~/ui'

import { Cover } from './Cover'

export interface PostLink {
  title: string
  href: string
  /** `YYYY-MM-DD` */
  date: string
  description?: string | undefined
  /** The site it is on, when that is another one. */
  source?: string
}

export const showDate = (date: string) => formatDate(date, { locale: 'en-GB', dateStyle: 'medium' })

function Day(props: { date: string }) {
  return (
    <Copy
      size="small"
      state="fog"
      tag="span"
    >
      <time datetime={props.date}>{showDate(props.date)}</time>
    </Copy>
  )
}

/** Posts as cards with a drawn cover. */
export function PostCards(props: {
  posts: readonly PostLink[]
  level?: 'h2' | 'h3'
  /** For cards below the first screen: they arrive as you scroll. */
  reveal?: boolean
}) {
  return (
    <Grid
      tag="ul"
      multiple="list"
      columns={{ xs: 1, md: 2, lg: 3 }}
      gap="l"
      rowGap="xxl"
      data-reveal-each={props.reveal ? 'row' : undefined}
    >
      <For
        each={props.posts}
        by={(p) => p.href}
      >
        {(p) => (
          <li>
            <CardLink
              href={p.href}
              size="flush"
              variant="plain"
            >
              <Cover href={p.href} />
              <CardBody>
                <Day date={p.date} />
                <Heading
                  tag={props.level ?? 'h3'}
                  size="title"
                >
                  {p.title}
                </Heading>
                {p.description ? (
                  <Copy
                    size="small"
                    state="mist"
                  >
                    {p.description}
                  </Copy>
                ) : null}
              </CardBody>
            </CardLink>
          </li>
        )}
      </For>
    </Grid>
  )
}

/** Posts as plain rows: the date and the title. */
export function PostRows(props: { posts: readonly PostLink[]; reveal?: boolean }) {
  return (
    <Rows data-reveal-each={props.reveal ? '' : undefined}>
      <For
        each={props.posts}
        by={(p) => p.href}
      >
        {(p) => (
          <li>
            <RowLink href={p.href}>
              <Day date={p.date} />
              <Stack gap="xxs">
                <Heading
                  tag="h3"
                  size="card"
                >
                  {p.title}
                </Heading>
                {p.source ? (
                  <Copy
                    size="small"
                    state="fog"
                    tag="span"
                  >
                    {p.source}
                  </Copy>
                ) : null}
              </Stack>
            </RowLink>
          </li>
        )}
      </For>
    </Rows>
  )
}
