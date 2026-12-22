import { For } from '@pyreon/core'

import { Copy, Grid, Heading, Stack } from '~/ui'

const Point = Stack.config({ name: 'Point' })
  .attrs({ tag: 'li' })
  .theme((t) => ({
    gap: t.spacing.xs,
    paddingTop: t.spacing.m,
    borderTop: '1px solid',
    borderColor: t.color.line,
  }))

interface PointsProps {
  items: readonly { title: string; text: string }[]
  /** On a large screen. Below that there are two, then one. */
  columns: number
}

/** Short points side by side: a title and a sentence or two. */
export function Points(props: PointsProps) {
  return (
    <Grid
      tag="ul"
      multiple="list"
      columns={{ xs: 1, md: 2, lg: props.columns }}
      gap="xl"
      data-reveal-each="row"
    >
      <For
        each={props.items}
        by={(p) => p.title}
      >
        {(p) => (
          <Point>
            <Heading
              tag="h3"
              size="card"
            >
              {p.title}
            </Heading>
            <Copy
              size="small"
              state="mist"
            >
              {p.text}
            </Copy>
          </Point>
        )}
      </For>
    </Grid>
  )
}
