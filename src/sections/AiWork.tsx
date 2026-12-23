import { aiWork } from '~/content/work'
import { Card, Copy, Grid, Heading, Quiet, Stack, TextLink } from '~/ui'

import { Points } from './Points'

/** How I work with AI, on dark metal, with what I wrote about it. */
export function AiPanel() {
  return (
    <Card
      size="panel"
      variant="graphite"
      data-theme="graphite"
      data-reveal="panel"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
        >
          <Heading
            id="ai"
            size="section"
          >
            <Quiet>AI writes a lot of my code.</Quiet> I’m still responsible for it
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            I work with coding agents every day. I decide what to build, split the work between
            them, and write the checks that catch their mistakes and mine.
          </Copy>
        </Grid>
        <Points
          items={aiWork}
          columns={4}
        />
        <Copy state="mist">
          Two things that went wrong:{' '}
          <TextLink href="/blog/the-rule-my-agents-never-read/">a rule that never loaded</TextLink>{' '}
          and{' '}
          <TextLink href="/blog/tests-that-never-touched-the-timer/">
            862 tests that missed a freeze
          </TextLink>
          .
        </Copy>
      </Stack>
    </Card>
  )
}
