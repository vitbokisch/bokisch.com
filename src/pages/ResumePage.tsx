import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'

import { profile } from '~/content/profile'
import {
  aiWork,
  consulting,
  currentWork,
  education,
  languages,
  leadership,
  openSourceRoles,
  roles,
  skills,
} from '~/content/work'
import { RESUME_BASE, resumeFiles } from '~/resume/files'
import { Points } from '~/sections/Points'
import { Timeline } from '~/sections/Timeline'
import { personJsonLd, usePageHead } from '~/shell/head'
import {
  Backdrop,
  CardLink,
  Chip,
  Cluster,
  Copy,
  el,
  Grid,
  Heading,
  RowLink,
  Rows,
  Section,
  Stack,
  up,
  Wrap,
} from '~/ui'

const Columns = el.config({ name: 'ResumeColumns' }).theme((t) => ({
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '220px minmax(0, 1fr)' },
  gap: { xs: t.spacing.xl, lg: t.spacing.huge },
}))

/** The page's own contents, in view while the roles scroll. */
const Contents = el
  .config({ name: 'Contents' })
  .attrs({ tag: 'nav' })
  .theme((t) => ({
    display: { xs: 'none', lg: 'block' },
    extendCss: `${up(t, 'lg')} { position: sticky; top: 104px; align-self: start; }`,
  }))

const FACTS = [
  { href: '#ai', label: 'Working with AI' },
  { href: '#now', label: 'What I work with now' },
  { href: '#people', label: 'Teams I’ve led' },
  { href: '#consulting', label: 'Consulting' },
  { href: '#projects', label: 'Open source' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
]

function Downloads() {
  return (
    <Grid
      tag="ul"
      multiple="list"
      columns={{ xs: 2, md: 5 }}
      aria-label="Download the resume"
      data-print="hide"
    >
      <For
        each={resumeFiles}
        by={(f) => f.ext}
      >
        {(f) => (
          <li>
            <CardLink
              href={`${RESUME_BASE}.${f.ext}`}
              download
              size="small"
              state={f.ext === 'pdf' ? 'featured' : undefined}
            >
              <Stack gap="xxs">
                <Heading
                  tag="span"
                  size="card"
                >
                  {f.label}
                </Heading>
                <Copy
                  size="small"
                  state="fog"
                >
                  {f.hint}
                </Copy>
              </Stack>
            </CardLink>
          </li>
        )}
      </For>
    </Grid>
  )
}

function Block(props: { id: string; title: string; intro?: string; children: VNodeChild }) {
  return (
    <Stack
      tag="section"
      gap="xl"
      aria-labelledby={props.id}
    >
      <Heading
        id={props.id}
        size="section"
        data-reveal
      >
        {props.title}
      </Heading>
      {props.intro ? <Copy state="mist">{props.intro}</Copy> : null}
      {props.children}
    </Stack>
  )
}

function Skills() {
  return (
    <Stack gap="l">
      <For
        each={skills}
        by={(s) => s.label}
      >
        {(s) => (
          <Stack gap="s">
            <Heading
              tag="h3"
              size="card"
            >
              {s.label}
            </Heading>
            <Cluster gap="xs">
              <For
                each={s.items}
                by={(i) => i}
              >
                {(i) => <Chip>{i}</Chip>}
              </For>
            </Cluster>
          </Stack>
        )}
      </For>
    </Stack>
  )
}

const Fact = RowLink.config({ name: 'Fact' }).attrs({ tag: 'div' } as Record<string, unknown>)

function Education() {
  return (
    <Rows>
      <For
        each={education}
        by={(e) => e.school + e.years}
      >
        {(e) => (
          <li>
            <Fact>
              <Copy
                size="small"
                state="fog"
              >
                {e.years}
              </Copy>
              <div>
                <Copy state="strong">{e.school}</Copy>
                <Copy
                  size="small"
                  state="mist"
                >
                  {e.field}
                </Copy>
              </div>
            </Fact>
          </li>
        )}
      </For>
      <li>
        <Fact>
          <Copy
            size="small"
            state="fog"
          >
            Languages
          </Copy>
          <Copy state="strong">{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</Copy>
        </Fact>
      </li>
    </Rows>
  )
}

function OnThisPage() {
  return (
    <Contents aria-label="On this page">
      <Rows>
        <For
          each={FACTS}
          by={(f) => f.href}
        >
          {(f) => (
            <li>
              <RowLink
                href={f.href}
                size="small"
              >
                <Copy
                  size="small"
                  state="mist"
                >
                  {f.label}
                </Copy>
              </RowLink>
            </li>
          )}
        </For>
      </Rows>
    </Contents>
  )
}

function Resume() {
  return (
    <Columns>
      <OnThisPage />
      <Stack gap="huge">
        <Block
          id="ai"
          title="Working with AI"
        >
          <Points
            items={aiWork}
            columns={2}
          />
        </Block>
        <Block
          id="now"
          title="What I work with now"
          intro="Apart from my job, in my own projects. Some are open source and some are private."
        >
          <Points
            items={currentWork}
            columns={2}
          />
        </Block>
        <Block
          id="people"
          title="Teams I’ve led"
        >
          <Points
            items={leadership}
            columns={2}
          />
        </Block>
        <Block
          id="consulting"
          title="Consulting"
          intro="I do this from time to time next to my full-time work, for companies of different sizes. AI has changed a lot of it, but the experience still helps."
        >
          <Points
            items={consulting}
            columns={3}
          />
        </Block>
        <Block
          id="projects"
          title="Open source"
        >
          <Timeline roles={openSourceRoles} />
        </Block>
        <Block
          id="experience"
          title="Experience"
        >
          <Timeline roles={roles} />
        </Block>
        <Block
          id="skills"
          title="Skills"
        >
          <Skills />
        </Block>
        <Block
          id="education"
          title="Education and languages"
        >
          <Education />
        </Block>
      </Stack>
    </Columns>
  )
}

export function ResumePage() {
  usePageHead({
    path: '/resume',
    title: `Resume: ${profile.name}`,
    description:
      'My eleven roles since 2012, the teams I’ve led and my open-source work. You can download a one-page version as PDF, Word, Markdown or plain text.',
    jsonLd: { '@type': 'ProfilePage', mainEntity: personJsonLd },
  })

  return (
    <Section size="page">
      <Backdrop />
      <Wrap>
        <Stack gap="huge">
          <Stack gap="xl">
            <Heading
              tag="h1"
              size="page"
            >
              Thirteen years <br />
              of shipping
            </Heading>
            <Copy
              size="lede"
              state="mist"
              multiple="wide"
            >
              {profile.summary}
            </Copy>
            <Downloads />
          </Stack>
          <Resume />
        </Stack>
      </Wrap>
    </Section>
  )
}
