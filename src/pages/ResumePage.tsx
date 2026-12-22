import { For } from '@pyreon/core'

import { profile } from '~/content/profile'
import { education, languages, openSourceRoles, roles, skills } from '~/content/work'
import { RESUME_BASE, resumeFiles } from '~/resume/files'
import { personJsonLd, usePageHead } from '~/shell/head'
import { breakpoints, radius, space } from '~/theme/tokens'
import { el, focusRing, type LinkAttrs, tone } from '~/ui/bases'
import { Band, Copy, Heading, Ruled, Stack } from '~/ui/kit'
import { RoleItem, Years } from '~/ui/Resume'

const Files = el
  .config({ name: 'Files' })
  .attrs({ tag: 'ul', block: true })
  .theme(() => ({
    display: 'grid',
    gap: space[3],
    margin: 0,
    padding: 0,
    listStyle: 'none',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))',
  }))

const FileLink = el
  .config({ name: 'FileLink' })
  .attrs<LinkAttrs>({ tag: 'a', block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    height: '100%',
    padding: 18,
    borderRadius: radius.control,
    backgroundColor: tone(m, 'surface'),
    border: '1px solid',
    borderColor: tone(m, 'line'),
    color: 'inherit',
    textDecoration: 'none',
    focus: focusRing(m),
    extendCss: `transition: background-color 160ms, color 160ms, border-color 160ms; &:hover { background: ${tone(m, 'lamp')}; border-color: ${tone(m, 'lamp')}; color: ${tone(m, 'onLamp')}; } &:hover p { color: inherit; }`,
  }))

/** The first file is the one most people want, so it is the filled one. */
const MainFile = FileLink.config({ name: 'MainFile' }).theme((_t, m) => ({
  backgroundColor: tone(m, 'lamp'),
  borderColor: tone(m, 'lamp'),
  color: tone(m, 'onLamp'),
  extendCss: `& p { color: inherit; } &:hover { background: ${tone(m, 'ink')}; border-color: ${tone(m, 'ink')}; color: ${tone(m, 'bg')}; }`,
}))

const Facts = el
  .config({ name: 'Facts' })
  .attrs({ tag: 'dl', block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({
    margin: 0,
    extendCss: `& > div { display: grid; gap: 4px; padding: 18px 0; border-top: 1px solid ${tone(m, 'line')}; } & dd { margin: 0; } @media (min-width: ${breakpoints.md}px) { & > div { grid-template-columns: 150px minmax(0, 1fr); column-gap: ${space[6]}px; } }`,
  }))

const Block = el
  .config({ name: 'ResumeBlock' })
  .attrs({ tag: 'section', block: true, contentAlignX: 'block' })
  .theme(() => ({ extendCss: `display: flex; flex-direction: column; gap: ${space[5]}px;` }))

function Downloads() {
  return (
    <Files
      aria-label="Download the resume"
      data-print="hide"
    >
      <For
        each={resumeFiles}
        by={(f) => f.ext}
      >
        {(f) => {
          const Card = f.ext === 'pdf' ? MainFile : FileLink
          return (
            <li>
              <Card
                href={`${RESUME_BASE}.${f.ext}`}
                download
              >
                <Heading
                  tag="span"
                  size="card"
                >
                  {f.label}
                </Heading>
                <Copy
                  state="fog"
                  size="small"
                >
                  {f.hint}
                </Copy>
              </Card>
            </li>
          )
        }}
      </For>
    </Files>
  )
}

function OpenSource() {
  return (
    <Block aria-labelledby="projects">
      <Heading
        id="projects"
        size="section"
      >
        Open source
      </Heading>
      <Ruled>
        <For
          each={openSourceRoles}
          by={(r) => r.id}
        >
          {(r) => <RoleItem role={r} />}
        </For>
      </Ruled>
    </Block>
  )
}

function Experience() {
  return (
    <Block aria-labelledby="experience">
      <Heading
        id="experience"
        size="section"
      >
        Experience
      </Heading>
      <Ruled>
        <For
          each={roles}
          by={(r) => r.id}
        >
          {(r) => <RoleItem role={r} />}
        </For>
      </Ruled>
    </Block>
  )
}

function Skills() {
  return (
    <Block aria-labelledby="skills">
      <Heading
        id="skills"
        size="section"
      >
        Skills
      </Heading>
      <Facts>
        <For
          each={skills}
          by={(s) => s.label}
        >
          {(s) => (
            <div>
              <dt>
                <Years tag="span">{s.label}</Years>
              </dt>
              <dd>
                <Copy>{s.items.join(', ')}</Copy>
              </dd>
            </div>
          )}
        </For>
      </Facts>
    </Block>
  )
}

function Education() {
  return (
    <Block aria-labelledby="education">
      <Heading
        id="education"
        size="section"
      >
        Education and languages
      </Heading>
      <Facts>
        <For
          each={education}
          by={(e) => e.school + e.years}
        >
          {(e) => (
            <div>
              <dt>
                <Years tag="span">{e.years}</Years>
              </dt>
              <dd>
                <Copy>{e.school}</Copy>
                <Copy
                  state="fog"
                  size="small"
                >
                  {e.field}
                </Copy>
              </dd>
            </div>
          )}
        </For>
        <div>
          <dt>
            <Years tag="span">Languages</Years>
          </dt>
          <dd>
            <Copy>{languages.map((l) => `${l.name} (${l.level})`).join(', ')}</Copy>
          </dd>
        </div>
      </Facts>
    </Block>
  )
}

export function ResumePage() {
  usePageHead({
    path: '/resume',
    title: `Resume: ${profile.name}`,
    description:
      'Ten product roles since 2012, two open-source projects, and the same resume as PDF, Word, Markdown, plain text or JSON.',
    jsonLd: { '@type': 'ProfilePage', mainEntity: personJsonLd },
  })

  return (
    <Band size="page">
      <Stack size="g8">
        <Stack size="g6">
          <Heading
            tag="h1"
            size="page"
          >
            Resume
          </Heading>
          <Copy
            size="lede"
            style="max-width: 760px;"
          >
            {profile.summary}
          </Copy>
          <Downloads />
        </Stack>

        <OpenSource />

        <Experience />

        <Skills />

        <Education />
      </Stack>
    </Band>
  )
}
