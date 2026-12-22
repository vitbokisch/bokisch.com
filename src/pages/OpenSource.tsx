import { For } from '@pyreon/core'

import { colophon, PYREON_VERSION, pyreonParts, vitusLabsParts } from '~/content/projects'
import { usePageHead } from '~/shell/head'
import { Band, Button, Copy, Heading, Row, Ruled, Split, Stack, TextLink } from '~/ui/kit'
import { Projects } from '~/ui/Projects'
import { PyreonDemo } from '~/ui/PyreonDemo'

function Intro() {
  return (
    <Band size="page">
      <Stack size="g5">
        <Heading
          tag="h1"
          size="page"
        >
          Open source
        </Heading>
        <Copy
          size="lede"
          state="mist"
        >
          I maintain two projects, both MIT licensed. Vitus Labs is a React toolkit I’ve worked on
          since 2018. Pyreon is what I made when I wanted the framework itself to work differently.
        </Copy>
      </Stack>
    </Band>
  )
}

function Pyreon() {
  return (
    <Band
      state="pine"
      id="pyreon"
      aria-labelledby="pyreon-title"
    >
      <Stack size="g8">
        <Split variant="even">
          <Stack size="g4">
            <Heading
              id="pyreon-title"
              size="page"
            >
              Pyreon
            </Heading>
            <Copy state="pine">Since 2025. Pre-1.0, more than 80 packages on npm.</Copy>
          </Stack>
          <Stack size="g5">
            <Copy
              size="lede"
              state="pine"
            >
              A signal-based UI framework in TypeScript. Components run once, there is no virtual
              DOM, and an update writes only the DOM node that reads the changed signal. It covers
              the browser, server rendering and static sites; iOS and Android output is
              experimental.
            </Copy>
            <Row size="g3">
              <Button
                state="lamp"
                href="https://pyreon.dev/docs"
              >
                Read the docs
              </Button>
              <Button
                state="pine"
                href="https://github.com/pyreon/pyreon"
              >
                Pyreon on GitHub
              </Button>
            </Row>
          </Stack>
        </Split>
        <PyreonDemo />
        <Stack size="g4">
          <Heading size="item">What’s in it</Heading>
          <Projects
            items={pyreonParts}
            onPine
          />
        </Stack>
        <Split>
          <Heading size="item">Measured in public</Heading>
          <Stack size="g4">
            <Copy state="pine">
              The same keyed-table app is 18.5 KB of gzipped JavaScript in Pyreon, 69.6 KB in React
              and 7.7 KB in Solid. It is a synthetic benchmark that I wrote and ran myself, in
              November 2026. The record lists what Pyreon loses, and the wins I have since
              withdrawn.
            </Copy>
            <Row size="g5">
              <TextLink href="https://pyreon.dev/docs/benchmarks">Benchmark record</TextLink>
              <TextLink href="https://pyreon.dev/blog/we-keep-retracting-our-benchmark-wins">
                Why I withdraw results
              </TextLink>
            </Row>
          </Stack>
        </Split>
      </Stack>
    </Band>
  )
}

function VitusLabs() {
  return (
    <Band
      id="vitus-labs"
      aria-labelledby="vitus-labs-title"
    >
      <Stack size="g8">
        <Split variant="even">
          <Stack size="g4">
            <Heading
              id="vitus-labs-title"
              size="page"
            >
              Vitus Labs
            </Heading>
            <Copy state="mist">Since 2018. React, web and React Native.</Copy>
          </Stack>
          <Stack size="g5">
            <Copy
              size="lede"
              state="mist"
            >
              Libraries for building design systems in React, and the shared tooling to publish
              them. If you have used rocketstyle or kinetic in Pyreon, this is where they come from.
            </Copy>
            <Row size="g3">
              <Button
                state="solid"
                href="https://vitus-labs.com"
              >
                Visit vitus-labs.com
              </Button>
              <Button
                state="outline"
                href="https://github.com/vitus-labs"
              >
                Vitus Labs on GitHub
              </Button>
            </Row>
          </Stack>
        </Split>
        <Projects items={vitusLabsParts} />
      </Stack>
    </Band>
  )
}

function Colophon() {
  return (
    <Band
      size="flush"
      id="colophon"
      aria-labelledby="colophon-title"
    >
      <Split>
        <Stack size="g4">
          <Heading
            id="colophon-title"
            size="section"
          >
            How this site is built
          </Heading>
          <Copy state="mist">
            On Pyreon {PYREON_VERSION}, as static pages with a few interactive islands.{' '}
            <TextLink href="https://github.com/vitbokisch/bokisch.com">Read the source</TextLink>,
            or <TextLink href="/blog/rebuilding-this-site/">how the rebuild went</TextLink>.
          </Copy>
        </Stack>
        <Ruled>
          <For
            each={colophon}
            by={(c) => c.name}
          >
            {(c) => (
              <li>
                <Stack
                  size="g1"
                  style="padding: 16px 0;"
                >
                  <Heading
                    tag="h3"
                    size="card"
                  >
                    {c.name}
                  </Heading>
                  <Copy
                    state="mist"
                    size="small"
                  >
                    {c.use}
                  </Copy>
                </Stack>
              </li>
            )}
          </For>
        </Ruled>
      </Split>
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
      <Colophon />
    </>
  )
}
