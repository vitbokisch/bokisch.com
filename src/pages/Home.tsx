import { For } from '@pyreon/core'
import { Image } from '@pyreon/zero'

import portrait from '~/assets/images/vit-profile.png?optimize'
import { facts, hireHref, profile, services } from '~/content/profile'
import { elsewhere } from '~/content/projects'
import { roles, yearsOf } from '~/content/work'
import { Trace } from '~/islands'
import { AiPanel } from '~/sections/AiWork'
import { Points } from '~/sections/Points'
import { type PostLink, PostCards, PostRows } from '~/sections/Posts'
import { PyreonExhibit } from '~/sections/PyreonExhibit'
import { VitusLabsExhibit } from '~/sections/VitusLabsExhibit'
import { personJsonLd, usePageHead } from '~/shell/head'
import {
  Backdrop,
  Band,
  Button,
  Cluster,
  Copy,
  el,
  Grid,
  Heading,
  Quiet,
  RowLink,
  Rows,
  Section,
  Stack,
  Stat,
  TextLink,
  txt,
  Wrap,
} from '~/ui'

/** How far the portrait reaches under the line, so that a wave never shows its edge. */
const UNDER = 44

/** Sizes the hero by its column, not by the screen: every `cqw` below is 1% of it. */
const Frame = el.config({ name: 'HeroFrame' }).theme({ extendCss: 'container-type: inline-size;' })

/** What I say on the left, the portrait on the right, both standing on the line. */
const Stage = el.config({ name: 'Stage' }).theme((t) => ({
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 7fr) minmax(0, 5fr)' },
  gap: { xs: t.spacing.xl, md: t.spacing.l },
  // One row as tall as the stage, or the portrait would stop above the line.
  gridTemplateRows: { xs: 'auto', md: '1fr' },
  minHeight: { xs: 0, xl: 660 },
}))

const Words = el.config({ name: 'Words' }).theme((t) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  gap: { xs: t.spacing.l, xl: t.spacing.xl },
  paddingBottom: { xs: 0, md: UNDER + 48, xl: UNDER + 76 },
  /** Above the soft shadow, which reaches under the words. */
  position: 'relative',
  zIndex: 1,
  extendCss: 'align-self: end;',
}))

const Title = txt
  .config({ name: 'HeroTitle' })
  .attrs({ tag: 'h1' })
  .theme((t) => ({
    margin: 0,
    fontWeight: t.weight.medium,
    fontSize: { xs: '11.6cqw', md: '7cqw' },
    lineHeight: 1.02,
    letterSpacing: '-.05em',
    color: t.color.strong,
    extendCss: '& > span { display: block; }',
  }))

const Name = txt
  .config({ name: 'HeroName' })
  .attrs({ tag: 'span' })
  .theme((t) => ({
    ...t.text.lede,
    fontWeight: t.weight.medium,
    marginBottom: { xs: t.spacing.m, xl: t.spacing.l },
  }))

/** A cut-out photo that stands on the line, with a soft round shadow behind it. It sinks behind the line as the page scrolls. `data-moved` is set after an animated page change (index.html). */
const Portrait = el.config({ name: 'Portrait' }).theme((t) => ({
  position: 'relative',
  width: { xs: 'min(100%, 420px)', md: '44cqw' },
  marginLeft: { xs: 'auto', md: '-4cqw' },
  marginRight: { xs: 'auto', md: 0 },
  extendCss: `align-self: end; justify-self: end; @media screen and (prefers-reduced-motion: no-preference) { @supports (animation-timeline: scroll()) { animation: sink linear both; animation-timeline: scroll(root); animation-range: 0 90vh; } } &::before { content: ''; position: absolute; left: 50%; bottom: -16%; width: 140%; height: 132%; translate: -50% 0; background: ${t.effect.halo}; pointer-events: none; } @media screen and (prefers-reduced-motion: no-preference) { :root:not([data-moved]) &::before { animation: enter-halo 1.8s cubic-bezier(.16, 1, .3, 1) backwards; } :root:not([data-moved]) & > * { animation: enter 1.2s 120ms cubic-bezier(.16, 1, .3, 1) backwards; } } & > * { position: relative; filter: ${t.effect.lift}; } & img { display: block; width: 100%; height: auto; }`,
}))

function Hero() {
  return (
    <Section
      size="hero"
      multiple={['flush', 'clip']}
    >
      <Backdrop />
      <Wrap>
        <Frame>
          <Stage>
            <Words data-enter="late">
              <Title data-enter>
                <Name>
                  Vít Bokisch, <Quiet>product engineer in Prague</Quiet>
                </Name>
                <span>I ship products.</span>
                <span>
                  <Quiet variant="metal">I build frameworks.</Quiet>
                </span>
              </Title>
              <Copy
                size="lede"
                state="mist"
              >
                These days I work at Ubiquiti. Before that I was a contractor for companies like
                Exaforce, Mews, Spendee and STRV, sometimes leading the team. I also make Pyreon, an
                open-source UI framework.
              </Copy>
              <Cluster>
                <Button
                  state="accent"
                  size="large"
                  href="#contact"
                >
                  Hire me
                </Button>
                <Button
                  state="outline"
                  size="large"
                  href="/resume/"
                >
                  Read my resume
                </Button>
              </Cluster>
            </Words>
            <Portrait>
              <Image
                {...portrait}
                alt="Vít Bokisch, smiling, in a white shirt"
                sizes="(min-width: 1280px) 546px, (min-width: 768px) 44vw, min(100vw - 32px, 420px)"
                priority
                fit="contain"
              />
            </Portrait>
          </Stage>
        </Frame>
      </Wrap>
      <Trace />
    </Section>
  )
}

const FactsRow = Wrap.config({ name: 'FactsRow' }).theme({ paddingTop: { xs: 40, md: 56 } })

function Facts() {
  return (
    <FactsRow>
      <Grid
        columns={{ xs: 2, lg: 4 }}
        gap="xl"
      >
        <For
          each={facts}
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
    </FactsRow>
  )
}

function Services() {
  return (
    <Band
      size="near"
      aria-labelledby="services"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
          data-reveal
        >
          <Heading
            id="services"
            size="section"
          >
            <Quiet>What you can</Quiet> hire me for
          </Heading>
          <Stack gap="l">
            <Copy
              size="lede"
              state="mist"
            >
              I’ve been a contractor for most of my career, mainly for startups, and from time to
              time I also work as a consultant. You’d work with me directly, with no agency in
              between.
            </Copy>
            <Cluster>
              <Button
                state="primary"
                href={hireHref}
              >
                Email me about your project
              </Button>
            </Cluster>
          </Stack>
        </Grid>
        <Points
          items={services}
          columns={3}
        />
      </Stack>
    </Band>
  )
}

function Ai() {
  return (
    <Band
      size="follow"
      aria-labelledby="ai"
    >
      <AiPanel />
    </Band>
  )
}

function OpenSource() {
  return (
    <Band
      size="follow"
      aria-labelledby="open-source"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
          data-reveal
        >
          <Heading
            id="open-source"
            size="section"
          >
            <Quiet>I wanted one codebase for web, iOS and Android,</Quiet> so I built Pyreon
          </Heading>
          <Stack gap="l">
            <Copy
              size="lede"
              state="mist"
            >
              The same component becomes HTML on the web, SwiftUI on iOS and Jetpack Compose on
              Android. This site runs on the web part. iOS and Android are still experimental.
            </Copy>
            <Cluster>
              <Button
                state="outline"
                href="/open-source/"
              >
                See everything I maintain
              </Button>
            </Cluster>
          </Stack>
        </Grid>
        <Stack gap="m">
          <PyreonExhibit />
          <VitusLabsExhibit />
        </Stack>
      </Stack>
    </Band>
  )
}

const SHOWN = ['exaforce', 'cinnamon', 'mews', 'spendee', 'samba', 'strv']

function Work() {
  return (
    <Band
      size="follow"
      aria-labelledby="work"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
          data-reveal
        >
          <Heading
            id="work"
            size="section"
          >
            Products I’ve shipped
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            These are six of the eleven companies I’ve worked for since 2012. I usually worked on a
            core part of the product, so what I did had a direct effect on the business. Cinnamon
            raised most of its $2.5M while I was building its platform.{' '}
            <TextLink href="/resume/">The other five are on my resume</TextLink>.
          </Copy>
        </Grid>
        <Rows data-reveal-each>
          <For
            each={roles.filter((r) => SHOWN.includes(r.id))}
            by={(r) => r.id}
          >
            {(r) => (
              <li>
                <RowLink
                  href={`/resume/#${r.id}`}
                  size="large"
                >
                  <Copy
                    size="small"
                    state="fog"
                  >
                    {yearsOf(r)}
                  </Copy>
                  <Heading
                    tag="h3"
                    size="section"
                  >
                    {r.company}
                  </Heading>
                  <Stack gap="xxs">
                    <Copy>{r.headline}</Copy>
                    <Copy
                      size="small"
                      state="fog"
                    >
                      {r.about}
                    </Copy>
                  </Stack>
                </RowLink>
              </li>
            )}
          </For>
        </Rows>
      </Stack>
    </Band>
  )
}

function Writing(props: { posts: readonly PostLink[] }) {
  return (
    <Band
      size="follow"
      aria-labelledby="writing"
    >
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
          data-reveal
        >
          <Heading
            id="writing"
            size="section"
          >
            Writing about <Quiet>code and teams</Quiet>
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            Mostly about things that broke and how I fixed them. Read{' '}
            <TextLink href="/blog/">all posts</TextLink> or{' '}
            <TextLink href="/blog/rss.xml">subscribe by RSS</TextLink>.
          </Copy>
        </Grid>
        <PostCards
          posts={props.posts}
          reveal
        />
        <Grid variant="split">
          <Stack gap="xs">
            <Heading
              tag="h3"
              size="title"
            >
              From the project blogs
            </Heading>
            <Copy state="mist">
              Guides for people who use Pyreon or Vitus Labs, on{' '}
              <TextLink href="https://pyreon.dev/blog">pyreon.dev</TextLink> and{' '}
              <TextLink href="https://vitus-labs.com/blog">vitus-labs.com</TextLink>.
            </Copy>
          </Stack>
        </Grid>
        <PostRows
          posts={elsewhere}
          reveal
        />
      </Stack>
    </Band>
  )
}

export function Home(props: { posts: readonly PostLink[] }) {
  usePageHead({
    path: '/',
    title: `${profile.name}: ${profile.role}`,
    description: profile.description,
    jsonLd: { '@type': 'ProfilePage', mainEntity: personJsonLd },
  })

  return (
    <>
      <Hero />
      <Facts />
      <Services />
      <Ai />
      <Work />
      <OpenSource />
      <Writing posts={props.posts} />
    </>
  )
}
