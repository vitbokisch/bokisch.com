import { For } from '@pyreon/core'
import { formatDate } from '@pyreon/format'

import { CardBody, CardLink, Copy, Grid, Heading, RowLink, Rows } from '~/ui'

import { Cover } from './Cover'

export interface PostLink {
  title: string
  href: string
  /** `YYYY-MM-DD` */
  date: string
  description?: string | undefined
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
export function PostCards(props: { posts: readonly PostLink[]; level?: 'h2' | 'h3' }) {
  return (
    <Grid
      tag="ul"
      multiple="list"
      columns={{ xs: 1, md: 2, lg: 3 }}
      gap="l"
      rowGap="xxl"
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
export function PostRows(props: { posts: readonly PostLink[] }) {
  return (
    <Rows>
      <For
        each={props.posts}
        by={(p) => p.href}
      >
        {(p) => (
          <li>
            <RowLink href={p.href}>
              <Day date={p.date} />
              <Heading
                tag="h3"
                size="card"
              >
                {p.title}
              </Heading>
            </RowLink>
          </li>
        )}
      </For>
    </Rows>
  )
}
