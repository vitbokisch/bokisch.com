import {
  Column,
  Divider,
  type DocNode,
  Document,
  Heading,
  Link,
  List,
  ListItem,
  Page,
  type ResolvedStyles,
  Row,
  Section,
  Text,
} from '@pyreon/document'

import { profile, SITE, socials } from '../content/profile.ts'
import {
  aiWork,
  education,
  languages,
  openSourceRoles,
  type Role,
  roles,
  skills,
  yearsOf,
} from '../content/work.ts'
import { color } from '../theme/tokens.ts'
import type { ResumeExt } from './files.ts'

/**
 * The resume on one page, as a `@pyreon/document` tree.
 * `plugins/resume-files.ts` renders it to every download on /resume. The whole
 * history, with every point, is on the page itself and in the JSON file.
 *
 * The PDF gets columns, drawn by `pdf.ts`. Word, Markdown and plain text get
 * headings and paragraphs, and `word.ts` sets the ones for Word.
 */
export type ResumeLayout = Exclude<ResumeExt, 'json'>

const INK = color.strong.light
const MIST = color.mist.light
const FOG = color.fog.light
const ACCENT = color.accent.light
const LINE = color.line.light

const EXPERIENCE = 'Experience, on contract from 2015 to 2025'

const contacts = [
  { href: `mailto:${profile.email}`, label: profile.email },
  { href: SITE, label: profile.site },
  ...socials.filter((s) => s.id !== 'x').map((s) => ({ href: s.href, label: s.handle })),
]

const degrees = education.filter((e) => !e.exchange)
/** Each school once, with its degrees. */
const schools = [...new Set(degrees.map((e) => e.school))].map((name) => ({
  name,
  degrees: degrees.filter((e) => e.school === name).map((e) => `${e.field}, ${e.years}`),
}))
const exchanges = education
  .filter((e) => e.exchange)
  .map((e) => `${e.school} (${e.years})`)
  .join(', ')
const spoken = languages.map((l) => `${l.name} (${l.level})`).join(', ')

/* ---------------------------------------------------------------- the PDF */

/** A4 is 595pt wide. */
const SIDE = 46
const WIDTH = 595.28 - 2 * SIDE
/** The narrow column for skills and education, and the space before it. */
const ASIDE = 142
const GUTTER = 30
const MAIN = WIDTH - ASIDE - GUTTER
const YEARS = 60

type Child = DocNode | string

const styled = (node: DocNode, styles: ResolvedStyles): DocNode => ({ ...node, styles })

const run = (children: Child | Child[], styles: ResolvedStyles): DocNode =>
  styled(Text({ children }), styles)

const body = (children: Child | Child[], styles: ResolvedStyles = {}): DocNode =>
  run(children, { fontSize: 8.5, color: MIST, lineHeight: 1.34, ...styles })

const strong = (children: string, styles: ResolvedStyles = {}): DocNode =>
  body(children, { color: INK, fontWeight: 600, ...styles })

const rule = (width: number, margin: ResolvedStyles['margin']): DocNode =>
  styled(Divider({ color: LINE, thickness: 0.6 }), { width, ...(margin ? { margin } : {}) })

/** A line, the name of the section under it, and its content. */
const section = (
  name: string,
  width: number,
  children: DocNode[],
  { above = 14, below = 7 } = {},
): DocNode[] => [
  rule(width, [above, 0, 8, 0]),
  run(name, {
    fontSize: 9.6,
    fontWeight: 600,
    color: INK,
    letterSpacing: -0.08,
    lineHeight: 1.3,
    margin: [0, 0, below, 0],
  }),
  ...children,
]

const role = (r: Role, i: number): DocNode[] => [
  styled(
    Row({
      children: [
        Column({ children: body([strong(r.company), `  ${r.title}`]) }),
        Column({ width: YEARS, children: body(yearsOf(r), { color: FOG, textAlign: 'right' }) }),
      ],
    }),
    { margin: [i === 0 ? 0 : 7, 0, 1, 0] },
  ),
  ...(r.brief ? [body(r.brief)] : []),
]

/** A small label with its text on the next line. */
const entry = (label: string, text: string, i: number): DocNode[] => [
  strong(label, { margin: [i === 0 ? 0 : 6.5, 0, 0.5, 0] }),
  body(text),
]

const pdfPage = (): DocNode[] => [
  Row({
    children: [
      Column({
        children: [
          run(profile.name, {
            fontSize: 36,
            fontWeight: 600,
            color: INK,
            letterSpacing: -1.15,
            lineHeight: 1,
          }),
          run(`${profile.role}. ${profile.location}`, {
            fontSize: 11.5,
            color: MIST,
            letterSpacing: -0.08,
            lineHeight: 1.3,
            margin: [6, 0, 0, 0],
          }),
        ],
      }),
      Column({
        width: ASIDE,
        children: contacts.map(({ href, label }, i) =>
          styled(Link({ href, children: label }), {
            fontSize: 8.6,
            color: INK,
            lineHeight: 1.5,
            margin: [i === 0 ? 7 : 0, 0, 0, 0],
          }),
        ),
      }),
    ],
  }),

  // The line and the dot from the site.
  styled(Divider({ color: LINE, thickness: 0.6 }), { width: WIDTH, margin: [17, 0, 0, 0] }),
  styled(Divider({ color: ACCENT, thickness: 5 }), { width: 0, margin: [0, 0, 14, 2.5] }),

  run(profile.summary, {
    fontSize: 11,
    color: INK,
    letterSpacing: -0.06,
    lineHeight: 1.45,
  }),

  ...section('Working with AI', WIDTH, [
    Row({
      gap: 18,
      children: aiWork.map((a) => Column({ children: entry(a.title, a.brief, 0) })),
    }),
  ]),

  Row({
    gap: GUTTER,
    children: [
      Column({
        width: MAIN,
        children: [
          ...section('Open source', MAIN, openSourceRoles.flatMap(role)),
          ...section(EXPERIENCE, MAIN, roles.flatMap(role)),
        ],
      }),
      Column({
        width: ASIDE,
        children: [
          ...section(
            'Skills',
            ASIDE,
            skills.flatMap((s, i) => entry(s.label, s.items.join(', '), i)),
          ),
          ...section('Education and languages', ASIDE, [
            ...schools.flatMap((s, i) => [
              ...entry(s.name, s.degrees[0] ?? '', i),
              ...s.degrees.slice(1).map((d) => body(d, { margin: [2, 0, 0, 0] })),
            ]),
            ...entry('Exchanges', exchanges, 1),
            ...entry('Spoken languages', spoken, 1),
          ]),
        ],
      }),
    ],
  }),
]

/* ------------------------------------------- Word, Markdown, plain text */

/** For Word, a tab moves the years to the right, and a section of rows is a table. */
const flowPage = (layout: Exclude<ResumeLayout, 'pdf'>): DocNode[] => {
  const word = layout === 'docx'
  const heading = (level: 1 | 2 | 3, children: string) => Heading({ level, children })
  const facts = (
    rows: readonly (readonly [label: string, text: string])[],
    between = ': ',
  ): DocNode[] =>
    word
      ? [
          Section({
            children: rows.map((cells) =>
              Row({ children: cells.map((c) => Column({ children: Text({ children: c }) })) }),
            ),
          }),
        ]
      : [List({ children: rows.map((r) => ListItem({ children: r.join(between) })) })]
  const jobs = (all: readonly Role[], of: 'of' | 'at') =>
    all.flatMap((r) => [
      heading(3, `${r.title} ${of} ${r.company}${word ? `\t${yearsOf(r)}` : ` (${yearsOf(r)})`}`),
      ...(r.brief ? [Text({ children: r.brief })] : []),
    ])

  return [
    heading(1, profile.name),
    Text({ bold: true, children: `${profile.role}. ${profile.location}` }),
    Text({
      children: contacts.flatMap(({ href, label }, i) => [
        ...(i === 0 ? [] : [' · ']),
        layout === 'txt' ? label : Link({ href, children: label }),
      ]),
    }),
    Text({ children: profile.summary }),
    heading(2, 'Working with AI'),
    ...facts(
      aiWork.map((a) => [a.title, word ? a.brief : a.text]),
      '. ',
    ),
    heading(2, 'Open source'),
    ...jobs(openSourceRoles, 'of'),
    heading(2, EXPERIENCE),
    ...jobs(roles, 'at'),
    heading(2, 'Skills'),
    ...facts(skills.map((s) => [s.label, s.items.join(', ')])),
    heading(2, 'Education and languages'),
    ...facts([
      ...degrees.map((e) => [e.years, `${e.school}. ${e.field}`] as const),
      ['Exchanges', exchanges],
      ['Languages', spoken],
    ]),
  ]
}

export function resumeDocument(layout: ResumeLayout) {
  return Document({
    title: `${profile.name}, resume`,
    author: profile.name,
    subject: profile.role,
    keywords: ['product engineer', 'AI agents', 'TypeScript', 'React', 'Pyreon', 'design systems'],
    language: 'en',
    children: Page({
      size: 'A4',
      margin: [40, SIDE, 24, SIDE],
      children: layout === 'pdf' ? pdfPage() : flowPage(layout),
    }),
  })
}
