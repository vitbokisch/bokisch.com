import { For } from '@pyreon/core'

import type { Project } from '~/content/projects'

import { el } from './bases'
import { Columns, Copy, Heading, Stack, TextLink } from './kit'

const Item = el
  .config({ name: 'ProjectItem' })
  .attrs({ tag: 'article', block: true, contentAlignX: 'block' })
  .theme(() => ({ justifyContent: 'flex-start', paddingTop: 20, paddingBottom: 20 }))

/** Packages in two columns: name, one sentence, link to the docs. */
export function Projects(props: { items: readonly Project[]; onPine?: boolean }) {
  return (
    <Columns>
      <For
        each={props.items}
        by={(p) => p.name}
      >
        {(p) => (
          <Item>
            <Stack size="g2">
              <Heading
                tag="h3"
                size="card"
              >
                <TextLink href={p.href}>{p.name}</TextLink>
              </Heading>
              <Copy
                state={props.onPine ? 'pine' : 'mist'}
                size="small"
              >
                {p.text}
              </Copy>
            </Stack>
          </Item>
        )}
      </For>
    </Columns>
  )
}
