import { For } from '@pyreon/core'

import { colophon, github, pyreonParts, vitusLabsParts } from '~/content/projects'
import { ExhibitParts } from '~/sections/ExhibitParts'
import { PyreonExhibit } from '~/sections/PyreonExhibit'
import { VitusLabsExhibit } from '~/sections/VitusLabsExhibit'
import { usePageHead } from '~/shell/head'
import {
  Backdrop,
  Band,
  Copy,
  Grid,
  Heading,
  Quiet,
  RowLink,
  Rows,
  Section,
  Stack,
  Stat,
  TextLink,
  Wrap,
} from '~/ui'

function Intro() {
  return (
    <Section
      size="page"
      multiple="tight"
    >
      <Backdrop />
      <Wrap>
        <Stack gap="l">
          <Heading
            tag="h1"
            size="page"
          >
            <Quiet>Two projects,</Quiet> <br />
            one long argument <br />
            about components
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            Both are MIT licensed. Vitus Labs is a React toolkit I’ve worked on since 2018. Pyreon
            is what I made when I wanted the framework itself to work differently.
          </Copy>
        </Stack>
      </Wrap>
    </Section>
  )
}

function Pyreon() {
  return (
    <Band
      size="follow"
      id="pyreon"
      aria-label="Pyreon"
    >
      <Stack gap="l">
        <PyreonExhibit level="h2">
          <ExhibitParts
            items={pyreonParts}
            span={3}
          />
        </PyreonExhibit>
        <Copy state="mist">
          The benchmark record lists what Pyreon loses, and the wins I have since withdrawn.{' '}
          <TextLink href="https://pyreon.dev/blog/we-keep-retracting-our-benchmark-wins">
            Why I withdraw results
          </TextLink>
          .
        </Copy>
      </Stack>
    </Band>
  )
}

function VitusLabs() {
  return (
    <Band
      size="follow"
      id="vitus-labs"
      aria-label="Vitus Labs"
    >
      <VitusLabsExhibit level="h2">
        <ExhibitParts
          items={vitusLabsParts}
          span={4}
        />
      </VitusLabsExhibit>
    </Band>
  )
}

/** The year in numbers. */
function Github() {
  return (
    <Band
      size="follow"
      id="github"
      aria-labelledby="github-title"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
        >
          <Heading
            id="github-title"
            size="section"
          >
            <Quiet>A year on GitHub,</Quiet> with AI agents
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            In 2026 coding agents took over much of my typing, and it shows. The numbers are from{' '}
            <TextLink href="https://github.com/vitbokisch">my profile</TextLink> on 22 December.
          </Copy>
        </Grid>
        <Grid
          columns={{ xs: 1, sm: 3 }}
          gap="xl"
        >
          <For
            each={github.facts}
            by={(f) => f.label}
          >
            {(f) => (
              <Stat
                value={f.value}
                label={f.label}
              />
            )}
          </For>
        </Grid>
      </Stack>
    </Band>
  )
}

function Colophon() {
  return (
    <Band
      size="follow"
      id="colophon"
      aria-labelledby="colophon-title"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
        >
          <Heading
            id="colophon-title"
            size="section"
          >
            This site runs on it
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            Static pages with a few interactive islands, all built with Pyreon.{' '}
            <TextLink href="https://github.com/vitbokisch/bokisch.com">Read the source</TextLink>,
            or <TextLink href="/blog/rebuilding-this-site/">how the rebuild went</TextLink>.
          </Copy>
        </Grid>
        <Rows>
          <For
            each={colophon}
            by={(c) => c.name}
          >
            {(c) => (
              <li>
                <RowLink
                  tag="div"
                  size="wide"
                >
                  <Copy
                    variant="mono"
                    state="strong"
                  >
                    {c.name}
                  </Copy>
                  <Copy state="mist">{c.use}</Copy>
                </RowLink>
              </li>
            )}
          </For>
        </Rows>
      </Stack>
    </Band>
  )
}

export function OpenSourcePage() {
  usePageHead({
    path: '/open-source',
    title: 'Open source: Pyreon and Vitus Labs',
    description:
      'I maintain Pyreon, a signal-based UI framework where components run once, and Vitus Labs, a set of React libraries for design systems.',
  })

  return (
    <>
      <Intro />
      <Pyreon />
      <VitusLabs />
      <Github />
      <Colophon />
    </>
  )
}
