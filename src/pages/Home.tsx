import { For } from '@pyreon/core'
import { Image } from '@pyreon/zero'

import portrait from '~/assets/images/vit-profile.png?optimize'
import { facts, profile } from '~/content/profile'
import { elsewhere } from '~/content/projects'
import { roles, yearsOf } from '~/content/work'
import { Trace } from '~/islands'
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

const Portrait = el.config({ name: 'Portrait' }).theme({
  extendCss:
    'align-self: end; justify-self: end; width: min(100%, 400px); & img { display: block; width: 100%; height: auto; } @media (min-width: 768px) { width: 44cqw; margin-left: -4cqw; }',
})

function Hero() {
  return (
    <Section
      size="hero"
      multiple={['flush', 'clip']}
    >
      <Backdrop variant="studio" />
      <Wrap>
        <Frame>
          <Stage>
            <Words>
              <Title>
                <Name>
                  Vít Bokisch, <Quiet>product engineer in Prague</Quiet>
                </Name>
                <span>I ship products.</span>
                <span>
                  <Quiet>I build frameworks.</Quiet>
                </span>
              </Title>
              <Copy
                size="lede"
                state="mist"
              >
                I’ve built web apps for Exaforce, Mews, Spendee, Samba.ai and STRV, and I created
                Pyreon, an open-source UI framework.
              </Copy>
              <Cluster>
                <Button
                  state="primary"
                  size="large"
                  href={`mailto:${profile.email}`}
                >
                  Email me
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
                sizes="(min-width: 1280px) 546px, (min-width: 768px) 44vw, 400px"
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

function OpenSource() {
  return (
    <Band aria-labelledby="open-source">
      <Stack gap="xxl">
        <Grid
          variant="split"
          multiple="bottom"
        >
          <Heading
            id="open-source"
            size="section"
          >
            <Quiet>I wanted components that run once,</Quiet> so I built Pyreon
          </Heading>
          <Stack gap="l">
            <Copy
              size="lede"
              state="mist"
            >
              In most frameworks a component runs again whenever its state changes. In Pyreon it
              runs once, and an update writes only the DOM node that reads the changed value.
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
            Six of the ten companies I’ve worked with since 2012, as founding engineer, team lead
            and product engineer. <TextLink href="/resume/">All ten are on my resume</TextLink>.
          </Copy>
        </Grid>
        <Rows>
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
            Notes on building products and frameworks. Read{' '}
            <TextLink href="/blog/">all posts</TextLink> or{' '}
            <TextLink href="/blog/rss.xml">subscribe by RSS</TextLink>.
          </Copy>
        </Grid>
        <PostCards posts={props.posts} />
        <Grid variant="split">
          <Stack gap="xs">
            <Heading
              tag="h3"
              size="title"
            >
              From the project blogs
            </Heading>
            <Copy state="mist">
              Guides for the people who use them, on{' '}
              <TextLink href="https://pyreon.dev/blog">pyreon.dev</TextLink> and{' '}
              <TextLink href="https://vitus-labs.com/blog">vitus-labs.com</TextLink>.
            </Copy>
          </Stack>
        </Grid>
        <PostRows posts={elsewhere} />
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
      <OpenSource />
      <Work />
      <Writing posts={props.posts} />
    </>
  )
}
