import { For } from '@pyreon/core'
import { Image } from '@pyreon/zero'

import portrait from '~/assets/images/vit-profile.png?optimize'
import { profile } from '~/content/profile'
import { elsewhere } from '~/content/projects'
import { type Role, roles, yearsOf } from '~/content/work'
import { Trace } from '~/islands'
import { personJsonLd, usePageHead } from '~/shell/head'
import { breakpoints, radius, space } from '~/theme/tokens'
import { el, focusRing, type LinkAttrs, tone } from '~/ui/bases'
import { Band, Button, Copy, Heading, Row, Ruled, Split, Stack, TextLink, Wrap } from '~/ui/kit'
import { type PostLink, PostRows } from '~/ui/Posts'
import { PyreonDemo } from '~/ui/PyreonDemo'
import { Years } from '~/ui/Resume'

const Hero = el
  .config({ name: 'Hero' })
  .attrs({ tag: 'section', block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    backgroundColor: tone(m, 'field'),
    color: tone(m, 'onField'),
    paddingTop: { xs: space[5], md: space[7] },
    overflow: 'hidden',
  }))

const HeroBody = el
  .config({ name: 'HeroBody' })
  .attrs({ block: true })
  .theme(() => ({
    display: 'grid',
    gap: { xs: space[6], lg: 0 },
    gridTemplateColumns: 'minmax(0, 1fr)',
    extendCss: `@media (min-width: ${breakpoints.lg}px) { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); column-gap: ${space[7]}px; } & > img, & > div:last-child { align-self: end; }`,
  }))

const HeroCopy = el
  .config({ name: 'HeroCopy' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme(() => ({
    paddingTop: { xs: space[5], lg: space[6] },
    paddingBottom: { xs: 0, lg: 140 },
    extendCss: `display: flex; flex-direction: column; gap: ${space[6]}px;`,
  }))

const Portrait = el
  .config({ name: 'Portrait' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme(() => ({
    display: 'block',
    extendCss: `width: min(100%, 456px); margin-inline: auto; & img { width: 100%; height: auto; } @media (max-width: ${breakpoints.lg - 0.02}px) { width: min(74vw, 340px); }`,
  }))

const JobLink = el
  .config({ name: 'JobLink' })
  .attrs<LinkAttrs>({ tag: 'a', block: true })
  .theme((_t, m) => ({
    display: 'grid',
    gap: space[2],
    paddingTop: space[5],
    paddingBottom: space[5],
    color: 'inherit',
    textDecoration: 'none',
    borderRadius: radius.small,
    gridTemplateColumns: 'minmax(0, 1fr)',
    focus: focusRing(m),
    extendCss: `@media (min-width: ${breakpoints.md}px) { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); column-gap: ${space[6]}px; align-items: baseline; } &:hover h3 { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: .14em; text-decoration-color: ${tone(m, 'lamp')}; }`,
  }))

const SHOWN = ['exaforce', 'cinnamon', 'mews', 'spendee', 'strv']

function Intro() {
  return (
    <Hero>
      <Wrap>
        <Heading
          tag="h1"
          size="hero"
        >
          I ship products. <br />I build frameworks.
        </Heading>
        <HeroBody>
          <HeroCopy>
            <Copy
              size="lede"
              state="field"
            >
              I’m Vít Bokisch, a product engineer in Prague. I’ve built web apps for Exaforce, Mews,
              Spendee, Samba.ai and STRV, and I’m the creator of Pyreon, an open-source UI
              framework.
            </Copy>
            <Row size="g3">
              <Button
                state="solid"
                href={`mailto:${profile.email}`}
              >
                Email me
              </Button>
              <Button
                state="outline"
                href="/resume/"
              >
                Read my resume
              </Button>
            </Row>
          </HeroCopy>
          <Portrait>
            <Image
              {...portrait}
              alt="Vít Bokisch, smiling, in a white shirt"
              sizes="(min-width: 1024px) 456px, 340px"
              priority
              fit="contain"
            />
          </Portrait>
        </HeroBody>
      </Wrap>
      <Trace />
    </Hero>
  )
}

function Job(props: { role: Role }) {
  const r = props.role

  return (
    <li>
      <JobLink href={`/resume/#${r.id}`}>
        <Stack size="g1">
          <Heading
            tag="h3"
            size="item"
          >
            {r.company}
          </Heading>
          <Years>{yearsOf(r)}</Years>
        </Stack>
        <Stack size="g1">
          <Copy>{r.headline}</Copy>
          <Copy
            state="fog"
            size="small"
          >
            {r.about}
          </Copy>
        </Stack>
      </JobLink>
    </li>
  )
}

function Work() {
  return (
    <Band aria-labelledby="work">
      <Split>
        <Stack size="g4">
          <Heading
            id="work"
            size="section"
          >
            Products I’ve shipped
          </Heading>
          <Copy state="mist">
            Five of the ten companies I’ve worked with since 2012, as founding engineer, team lead
            and product engineer.
          </Copy>
        </Stack>
        <Stack size="g5">
          <Ruled>
            <For
              each={roles.filter((r) => SHOWN.includes(r.id))}
              by={(r) => r.id}
            >
              {(r) => <Job role={r} />}
            </For>
          </Ruled>
          <Copy>
            <TextLink href="/resume/">All ten roles, with downloads</TextLink>
          </Copy>
        </Stack>
      </Split>
    </Band>
  )
}

function OpenSource() {
  return (
    <Band
      state="pine"
      aria-labelledby="open-source"
    >
      <Stack size="g8">
        <Split variant="even">
          <Heading
            id="open-source"
            size="section"
          >
            I wanted components that run once, so I built Pyreon
          </Heading>
          <Stack size="g5">
            <Copy
              size="lede"
              state="pine"
            >
              In most frameworks a component runs again whenever its state changes. In Pyreon it
              runs once. The compiler wires each signal to the exact DOM node that reads it, so an
              update writes that node and nothing else.
            </Copy>
            <Row size="g3">
              <Button
                state="lamp"
                href="https://pyreon.dev"
              >
                Visit pyreon.dev
              </Button>
              <Button
                state="pine"
                href="/open-source/"
              >
                See everything I maintain
              </Button>
            </Row>
          </Stack>
        </Split>
        <PyreonDemo />
      </Stack>
    </Band>
  )
}

function Writing(props: { posts: readonly PostLink[] }) {
  return (
    <Band aria-labelledby="writing">
      <Split>
        <Stack size="g4">
          <Heading
            id="writing"
            size="section"
          >
            Writing
          </Heading>
          <Copy state="mist">
            Notes on building products and frameworks. <TextLink href="/blog/">All posts</TextLink>,
            or <TextLink href="/blog/rss.xml">subscribe by RSS</TextLink>.
          </Copy>
        </Stack>
        <Stack size="g7">
          <PostRows posts={props.posts} />
          <Stack size="g4">
            <Heading
              tag="h3"
              size="card"
            >
              From the Pyreon blog
            </Heading>
            <PostRows posts={elsewhere} />
          </Stack>
        </Stack>
      </Split>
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
      <Intro />
      <Work />
      <OpenSource />
      <Writing posts={props.posts} />
    </>
  )
}
