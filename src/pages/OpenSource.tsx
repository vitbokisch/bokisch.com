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
  Meter,
  Quiet,
  RowLink,
  Rows,
  Section,
  Stack,
  Stat,
  TextLink,
  Wrap,
  YearArch,
} from '~/ui'

const thisYear = github.years[github.years.length - 1]!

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
            <Quiet>Open source</Quiet> <br /> since 2018
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            I maintain two projects, both MIT licensed. I’ve worked on Vitus Labs, a set of React
            libraries, since 2018. I started Pyreon because I wanted one codebase for web, iOS and
            Android.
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
          The benchmark page includes the tests Pyreon loses and the results I had to take back.{' '}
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
          data-reveal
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
            My contributions on GitHub, year by year. In 2026 coding agents do a lot of the typing,
            and it shows.
          </Copy>
        </Grid>
        <YearArch
          value={thisYear.value.toLocaleString('en')}
          label="contributions"
          caption="2026 from January to December, with one petal for each week. The busier the week, the longer the petal."
          alt={`An arch of 52 petals, one for each week of 2026. They are short in January and February and long from March on. In total there were ${thisYear.value.toLocaleString('en')} contributions.`}
        />
        <Meter items={github.years} />
        <Grid
          columns={{ xs: 2, md: 3 }}
          gap="xl"
          data-reveal-each="row"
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
        <Copy
          size="small"
          state="fog"
        >
          Counted on 23 December 2026 for{' '}
          <TextLink href="https://github.com/vitbokisch">my account</TextLink>, private repositories
          included. A contribution is a commit, a pull request, an issue or a review, and a pull
          request usually counts twice, once as itself and once as its commit. In some projects I
          commit straight to main, so I count such a commit as one change, like a pull request. The
          lines include generated files. It’s a fun fact, and it doesn’t say how good the code is.
        </Copy>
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
          data-reveal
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
        <Rows data-reveal-each>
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
      'I maintain Pyreon, a UI framework with one codebase for web, iOS and Android, and Vitus Labs, a set of React libraries for design systems.',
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
