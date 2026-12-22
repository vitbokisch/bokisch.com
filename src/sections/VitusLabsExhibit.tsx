import type { VNodeChild } from '@pyreon/core'

import { VariantDemo } from '~/islands'
import { Button, Cluster, Copy, Exhibit, ExhibitCell, Glyph, Heading, Stack } from '~/ui'

/** Vitus Labs next to this site's own button, which its idea shaped. */
export function VitusLabsExhibit(props: { level?: 'h2' | 'h3'; children?: VNodeChild }) {
  return (
    <Exhibit data-reveal="panel">
      <ExhibitCell span={{ xs: 12, lg: 6 }}>
        <Stack
          gap="xl"
          multiple="fill"
        >
          <Cluster gap="m">
            <Glyph
              name="vitus"
              size="large"
            />
            <Stack gap="xxs">
              <Heading
                tag={props.level ?? 'h3'}
                size="title"
              >
                Vitus Labs
              </Heading>
              <Copy
                size="small"
                state="fog"
              >
                Since 2018. MIT, 15 packages.
              </Copy>
            </Stack>
          </Cluster>
          <Stack gap="l">
            <Copy state="mist">
              Libraries for building design systems in React and React Native. The idea at the
              center is rocketstyle: a component’s size, state and variant are separate dimensions
              that combine. I took it with me to Pyreon, and this site is built on it.
            </Copy>
            <Cluster gap="s">
              <Button
                state="primary"
                href="https://vitus-labs.com"
              >
                Visit vitus-labs.com
              </Button>
              <Button
                state="outline"
                href="https://github.com/vitus-labs"
              >
                GitHub
              </Button>
            </Cluster>
          </Stack>
        </Stack>
      </ExhibitCell>
      <ExhibitCell
        span={{ xs: 12, lg: 6 }}
        variant="flush"
      >
        <VariantDemo />
      </ExhibitCell>
      {props.children}
    </Exhibit>
  )
}
