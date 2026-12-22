import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'
import rowSource from 'virtual:snippet/src/islands/PriceRow.tsx'

import { bundleSizes, targets } from '~/content/projects'
import { PriceDemo } from '~/islands'
import {
  Button,
  Cluster,
  CodeWindow,
  Copy,
  el,
  Exhibit,
  ExhibitCell,
  Glyph,
  Heading,
  Meter,
  Numeral,
  Stack,
  TextLink,
} from '~/ui'

const Fan = el.config({ name: 'Fan' }).theme((t) => ({
  display: 'grid',
  gridTemplateColumns: { xs: '64px minmax(24px, 1fr) auto', md: '80px minmax(40px, 1fr) auto' },
  gap: t.spacing.s,
  extendCss: `align-items: center; & > svg { width: 100%; height: 192px; overflow: visible; } & > svg > path { fill: none; stroke: ${t.color.lineStrong}; stroke-width: 1.5; vector-effect: non-scaling-stroke; }`,
}))

const Targets = el.config({ name: 'Targets' }).attrs({ tag: 'ul' }).theme({
  margin: 0,
  padding: 0,
  listStyle: 'none',
  extendCss: '& > li { display: grid; align-content: center; height: 64px; }',
})

/** The space around text that shares a cell with something edge to edge. */
const Inset = el.config({ name: 'Inset' }).theme((t) => ({
  paddingLeft: t.layout.inset,
  paddingRight: t.layout.inset,
  paddingBottom: t.layout.inset,
}))

/** One file on the left, three platforms on the right. */
function Platforms() {
  return (
    <Fan>
      <Glyph
        name="pyreon"
        size="large"
      />
      <svg
        viewBox="0 0 100 192"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 96C60 96 40 32 100 32M0 96H100M0 96C60 96 40 160 100 160" />
      </svg>
      <Targets>
        <For
          each={targets}
          by={(t) => t.name}
        >
          {(t) => (
            <li>
              <Copy state="strong">{t.name}</Copy>
              <Copy
                size="caption"
                state="fog"
              >
                {t.note}
              </Copy>
            </li>
          )}
        </For>
      </Targets>
    </Fan>
  )
}

function CellHead(props: { title: string; text: string }) {
  return (
    <Stack gap="xs">
      <Heading
        tag="h3"
        size="title"
      >
        {props.title}
      </Heading>
      <Copy
        size="small"
        state="mist"
      >
        {props.text}
      </Copy>
    </Stack>
  )
}

function Title(props: { level: 'h2' | 'h3' }) {
  return (
    <Cluster
      gap="l"
      multiple="spread"
    >
      <Cluster gap="m">
        <Glyph
          name="pyreon"
          size="large"
        />
        <Stack gap="xxs">
          <Heading
            tag={props.level}
            size="title"
          >
            Pyreon
          </Heading>
          <Copy
            size="small"
            state="fog"
          >
            Since 2025. MIT, pre-1.0.
          </Copy>
        </Stack>
      </Cluster>
      <Cluster gap="s">
        <Button
          state="primary"
          href="https://pyreon.dev"
        >
          Visit pyreon.dev
        </Button>
        <Button
          state="outline"
          href="https://github.com/pyreon/pyreon"
        >
          GitHub
        </Button>
      </Cluster>
    </Cluster>
  )
}

function Size() {
  return (
    <Stack
      gap="xl"
      multiple="fill"
    >
      <Stack gap="s">
        <Numeral size="large">3.8×</Numeral>
        <Copy state="strong">smaller than the same app in React 19</Copy>
      </Stack>
      <Stack gap="m">
        <Meter
          items={bundleSizes}
          unit="KB"
        />
        <Copy
          size="caption"
          state="fog"
        >
          One table app, gzipped, November 2026. Synthetic, and I ran it myself.{' '}
          <TextLink href="https://pyreon.dev/docs/benchmarks">
            Full record, losses included
          </TextLink>
          .
        </Copy>
      </Stack>
    </Stack>
  )
}

/** Pyreon, shown instead of told: live rows, their source, a measurement, the targets. */
export function PyreonExhibit(props: { level?: 'h2' | 'h3'; children?: VNodeChild }) {
  return (
    <Exhibit data-reveal="panel">
      <ExhibitCell span={12}>
        <Title level={props.level ?? 'h3'} />
      </ExhibitCell>
      <ExhibitCell span={{ xs: 12, lg: 6 }}>
        <Stack gap="l">
          <CellHead
            title="Change a price"
            text="The row’s component doesn’t run again. The browser reports one text node written per change."
          />
          <PriceDemo />
        </Stack>
      </ExhibitCell>
      <ExhibitCell
        span={{ xs: 12, lg: 6 }}
        variant="flush"
      >
        <Stack
          gap="l"
          multiple="fill"
        >
          <CodeWindow
            file="PriceRow.tsx"
            note="the row you see, as it runs"
            html={rowSource}
            variant="bare"
          />
          <Inset>
            <Copy
              size="small"
              state="mist"
            >
              There is no dependency array, memo or state hook to get right. The price is a signal,
              and only the text that shows it reads it.
            </Copy>
          </Inset>
        </Stack>
      </ExhibitCell>
      <ExhibitCell span={{ xs: 12, lg: 5 }}>
        <Size />
      </ExhibitCell>
      <ExhibitCell span={{ xs: 12, lg: 7 }}>
        <Stack
          gap="l"
          multiple="fill"
        >
          <CellHead
            title="One component file, three platforms"
            text="The compiler turns the same .tsx into HTML, SwiftUI and Jetpack Compose. The native targets are experimental, and the docs say so too."
          />
          <Platforms />
        </Stack>
      </ExhibitCell>
      {props.children}
    </Exhibit>
  )
}
