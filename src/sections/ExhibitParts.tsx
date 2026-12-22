import { For } from '@pyreon/core'

import type { Project } from '~/content/projects'
import { CellLink, Copy, Glyph, Heading, Stack } from '~/ui'

interface ExhibitPartsProps {
  items: readonly Project[]
  /** How many of the panel's twelve columns each part takes on a large screen. */
  span: number
}

/** A project's packages as the last cells of its panel: name, one sentence, link to the docs. */
export function ExhibitParts(props: ExhibitPartsProps) {
  return (
    <For
      each={props.items}
      by={(p) => p.name}
    >
      {(p) => (
        <CellLink
          href={p.href}
          span={{ xs: 12, md: 6, lg: props.span }}
        >
          {p.glyph ? <Glyph name={p.glyph} /> : null}
          <Stack gap="xs">
            <Heading
              tag="h3"
              size="card"
            >
              {p.name}
            </Heading>
            <Copy
              size="small"
              state="mist"
            >
              {p.text}
            </Copy>
          </Stack>
        </CellLink>
      )}
    </For>
  )
}
