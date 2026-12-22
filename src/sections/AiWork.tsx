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
            <Quiet>AI agents write much of my code.</Quiet> I answer for all of it
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            I work with coding agents every day. My part is to decide what to build, split the work
            between agents, and build the checks that catch their mistakes and mine.
          </Copy>
        </Grid>
        <Points
          items={aiWork}
          columns={4}
        />
        <Copy state="mist">
          What went wrong on the way:{' '}
          <TextLink href="/blog/the-rule-my-agents-never-read/">
            the rule my agents never read
          </TextLink>{' '}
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
