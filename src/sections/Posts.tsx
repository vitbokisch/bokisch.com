import { For } from '@pyreon/core'

import { CardBody, CardLink, Copy, Grid, Heading, RowLink, Rows } from '~/ui'

import { Cover } from './Cover'

export interface PostLink {
  title: string
  href: string
  /** The small line with the title: its topic, or the site it is on. */
  label: string
  description?: string | undefined
}

function Label(props: { text: string }) {
  return (
    <Copy
      size="small"
      state="fog"
      tag="span"
    >
      {props.text}
    </Copy>
  )
}

/** Posts as cards with a drawn cover. */
export function PostCards(props: {
  posts: readonly PostLink[]
  level?: 'h2' | 'h3'
  /** Cards below the first screen arrive as you scroll: all of them, or the `rest` after the first three. */
  reveal?: boolean | 'rest'
}) {
  return (
    <Grid
      tag="ul"
      multiple="list"
      columns={{ xs: 1, md: 2, lg: 3 }}
      gap="l"
      rowGap="xxl"
      data-reveal-each={props.reveal === true ? 'row' : props.reveal}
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
                <Label text={p.label} />
                <Heading
                  tag={props.level ?? 'h3'}
                  size="title"
                  data-post-title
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

/** Posts as plain rows: the label and the title. */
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
              <Label text={p.label} />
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
