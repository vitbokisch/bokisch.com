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
  up,
  Wrap,
} from '~/ui'

/** How far the portrait reaches under the line, so that a wave never shows its edge. */
const UNDER = 44

/** Sizes the hero by its column, not by the screen: every `cqw` below is 1% of it. */
const Frame = el.config({ name: 'HeroFrame' }).theme({ extendCss: 'container-type: inline-size;' })

/**
 * On a large screen the name spans the column and the portrait stands in the
 * gap between its two words. Below that the parts stack.
 */
const Stage = el.config({ name: 'Stage' }).theme((t) => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 1fr)', xl: '1fr' },
  gap: { xs: t.spacing.l, md: t.spacing.xl, xl: 0 },
  height: { xs: 'auto', xl: `calc(54cqw + ${UNDER}px)` },
}))

const Claim = txt
  .config({ name: 'Claim' })
  .attrs({ tag: 'p' })
  .theme((t) => ({
    margin: 0,
    fontWeight: t.weight.medium,
    color: t.color.strong,
    ...t.text.title,
    extendCss: `order: -1; grid-column: 1 / -1; ${up(t, 'xl')} { position: absolute; left: 0; top: 4cqw; font-size: 34px; }`,
  }))

const Name = txt
  .config({ name: 'Name' })
  .attrs({ tag: 'h1' })
  .theme((t) => ({
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    margin: 0,
    fontWeight: t.weight.medium,
    fontSize: { xs: '27cqw', sm: '17.4cqw' },
    lineHeight: { xs: 0.92, sm: 1 },
    letterSpacing: '-.065em',
    whiteSpace: 'pre',
    color: t.color.strong,
    // The V has air on its left; the tracking leaves some on the right.
    marginLeft: '-.045em',
    marginRight: '.01em',
    extendCss: `grid-column: 1 / -1; ${up(t, 'xl')} { position: absolute; left: 0; right: 0; top: 17.4cqw; }`,
  }))

const Portrait = el.config({ name: 'Portrait' }).theme((t) => ({
  extendCss: `align-self: end; justify-self: center; width: min(100%, 400px); & img { width: 100%; height: auto; } ${up(t, 'xl')} { position: absolute; left: 16.6cqw; bottom: 0; width: 41cqw; }`,
}))

const Pitch = el.config({ name: 'Pitch' }).theme((t) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  gap: t.spacing.l,
  extendCss: `align-self: center; ${up(t, 'xl')} { position: absolute; right: 0; bottom: ${UNDER + 40}px; width: 38cqw; } ${up(t, 'xl')} { & > p { font-size: 18px; } }`,
}))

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
            <Name>
              <span>Vít </span>
              <span>Bokisch</span>
            </Name>
            <Claim>
              I ship products. <Quiet>I build frameworks.</Quiet>
            </Claim>
            <Pitch>
              <Copy
                size="lede"
                state="mist"
              >
                Product engineer in Prague. I’ve built web apps for Exaforce, Mews, Spendee,
                Samba.ai and STRV, and I created Pyreon, an open-source UI framework.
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
            </Pitch>
            <Portrait>
              <Image
                {...portrait}
                alt="Vít Bokisch, smiling, in a white shirt"
                sizes="(min-width: 1280px) 510px, 400px"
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
            Writing, <Quiet>with the numbers</Quiet>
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
              From the Pyreon blog
            </Heading>
            <Copy state="mist">Longer guides that I publish on pyreon.dev.</Copy>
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
