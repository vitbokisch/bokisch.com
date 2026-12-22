import {
  Column,
  Divider,
  type DocNode,
  Document,
  Heading,
  Link,
  Page,
  Row,
  Spacer,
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

/**
 * The resume on one page, as one `@pyreon/document` tree.
 * `plugins/resume-files.ts` renders it to every download on /resume. The whole
 * history, with every point, is on the page itself and in the JSON file.
 *
 * `layout: 'print'` is the PDF, with dates, roles and results in three columns. The
 * flowing formats (Word, Markdown, plain text) get headings and paragraphs.
 */
export type ResumeLayout = 'print' | 'flow'

const INK = color.strong.light
const MIST = color.mist.light
const FOG = color.fog.light
const ACCENT = color.accent.light
const LINE = color.line.light

const SIZE = 8.75
/** Between the rows of a section. */
const ROW_GAP = 5
/** Dates and labels, then the role, then what came of it. */
const DATE = 58
const ROLE = 150

/**
 * The PDF renderer puts a fixed 8pt under every text block and has no option
 * for it. A spacer is an empty 12pt line plus its height, so this one takes
 * its own line back and `points` more.
 */
const SPACER_LINE = 19.7
const pullUp = (points: number): DocNode => Spacer({ height: -(SPACER_LINE + points) })

const line = (children: string, props: { color?: string; bold?: boolean } = {}): DocNode =>
  Text({ size: SIZE, color: MIST, lineHeight: 1.1, ...props, children })

/** Columns of text: a width for each but the last, which takes the rest. */
const row = (...cells: [width: number | undefined, nodes: DocNode | DocNode[]][]): DocNode =>
  Row({
    children: cells.map(([width, children]) =>
      Column(width === undefined ? { children } : { width, children }),
    ),
  })

/** Rows with `gap` points between them instead of the renderer's own. */
const stack = (nodes: DocNode[], gap: number): DocNode[] =>
  nodes.flatMap((n, i) => (i === 0 ? [n] : [pullUp(8 - gap), n]))

const block = (name: string, print: DocNode[], flow: DocNode[], layout: ResumeLayout): DocNode[] =>
  layout === 'print'
    ? [
        pullUp(8.5),
        Divider({ color: LINE, thickness: 0.75 }),
        pullUp(3.5),
        Text({ size: 9.8, color: ACCENT, bold: true, lineHeight: 1.1, children: name }),
        pullUp(3),
        ...print,
      ]
    : [Heading({ level: 2, color: ACCENT, children: name }), ...flow]

/** Roles with a `brief` get a row each. The others share a last line that only names them. */
const work = (name: string, all: readonly Role[], layout: ResumeLayout): DocNode[] => {
  const list = all.filter((r) => r.brief)
  const others = all
    .filter((r) => !r.brief)
    .map((r) => `${r.company}, ${r.title} (${yearsOf(r)})`)
    .join('. ')

  return block(
    name,
    stack(
      [
        ...list.map((r) =>
          row(
            [DATE, line(yearsOf(r), { color: FOG })],
            [ROLE, [line(r.company, { color: INK, bold: true }), pullUp(8), line(r.title)]],
            [undefined, line(r.brief ?? '')],
          ),
        ),
        ...(others
          ? [row([DATE, line('Also', { color: FOG })], [undefined, line(`${others}.`)])]
          : []),
      ],
      ROW_GAP,
    ),
    [
      ...list.flatMap((r) => [
        Heading({ level: 3, color: INK, children: `${r.title}, ${r.company} (${yearsOf(r)})` }),
        Text({ color: MIST, children: r.brief ?? '' }),
      ]),
      ...(others ? [Text({ color: MIST, children: `Also: ${others}.` })] : []),
    ],
    layout,
  )
}

/** A label and one line of text. `flow` replaces both where there are no columns. */
const facts = (
  name: string,
  list: readonly (readonly [label: string, text: string, flow?: string])[],
  layout: ResumeLayout,
  style: { width: number; bold?: boolean },
): DocNode[] =>
  block(
    name,
    stack(
      list.map(([label, text]) =>
        row(
          [style.width, line(label, style.bold ? { color: INK, bold: true } : { color: FOG })],
          [undefined, line(text)],
        ),
      ),
      2.5,
    ),
    list.map(([label, text, flow = `${label}: ${text}`]) => Text({ color: MIST, children: flow })),
    layout,
  )

export function resumeDocument(layout: ResumeLayout) {
  const print = layout === 'print'
  const link = (href: string, label: string) =>
    Link({ href, color: print ? INK : ACCENT, children: label })
  const contacts = [
    link(`mailto:${profile.email}`, profile.email),
    link(SITE, profile.site),
    ...socials.filter((s) => s.id !== 'x').map((s) => link(s.href, s.handle)),
  ]

  return Document({
    title: `${profile.name}, resume`,
    author: profile.name,
    subject: profile.role,
    keywords: ['product engineer', 'AI agents', 'TypeScript', 'React', 'Pyreon', 'design systems'],
    language: 'en',
    children: Page({
      size: 'A4',
      // Left, top, right, bottom. The renderer's divider is 515pt wide, which is A4 less these sides.
      margin: [40, 28, 40, 12],
      children: [
        ...(print
          ? [
              Row({
                children: [
                  Column({
                    children: [
                      Text({
                        size: 27,
                        color: INK,
                        bold: true,
                        lineHeight: 1,
                        children: profile.name,
                      }),
                      pullUp(2),
                      Text({
                        size: 11,
                        color: ACCENT,
                        children: `${profile.role}. ${profile.location}`,
                      }),
                    ],
                  }),
                  Column({ width: 88, children: contacts.slice(0, 2) }),
                  Column({ width: 146, children: contacts.slice(2) }),
                ],
              }),
              Text({ size: 9.4, color: INK, lineHeight: 1.18, children: profile.summary }),
            ]
          : [
              Heading({ level: 1, color: INK, children: profile.name }),
              Text({
                size: 12,
                color: INK,
                bold: true,
                children: `${profile.role}. ${profile.location}.`,
              }),
              ...contacts.map((c) => Text({ children: c })),
              Text({ size: 12, color: MIST, lineHeight: 1.35, children: profile.summary }),
            ]),

        ...facts(
          'Working with AI',
          aiWork.map((a) => [a.title, a.brief, `${a.title}. ${a.text}`] as const),
          layout,
          { width: DATE + ROLE, bold: true },
        ),
        ...work('Open source', openSourceRoles, layout),
        ...work('Experience, on contract from 2015 to 2025', roles, layout),
        ...facts(
          'Skills',
          skills.map((s) => [s.label, s.items.join(', ')] as const),
          layout,
          { width: 94 },
        ),
        ...facts(
          'Education and languages',
          [
            ...education
              .filter((e) => !e.exchange)
              .map((e) => [e.years, `${e.school}. ${e.field}`] as const),
            [
              'Exchanges',
              education
                .filter((e) => e.exchange)
                .map((e) => `${e.school} (${e.years})`)
                .join(', '),
            ] as const,
            ['Languages', languages.map((l) => `${l.name} (${l.level})`).join(', ')] as const,
          ],
          layout,
          { width: DATE },
        ),
      ],
    }),
  })
}
