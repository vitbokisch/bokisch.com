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
  PageBreak,
  Row,
  Section,
  Spacer,
  Text,
} from '@pyreon/document'

import { profile, SITE, socials } from '../content/profile.ts'
import {
  education,
  languages,
  openSourceRoles,
  type Role,
  roles,
  skills,
  yearsOf,
} from '../content/work.ts'

/**
 * The resume as one `@pyreon/document` tree. `plugins/resume-files.ts` renders
 * it to every download on /resume.
 *
 * `layout: 'print'` is the PDF: dates in a left column and tight bullets. The
 * flowing formats (Word, Markdown, plain text) get real lists instead.
 */
export type ResumeLayout = 'print' | 'flow'

const INK = '#0E201B'
const MIST = '#3A4D46'
const PINE = '#2C5A49'
const LINE = '#CBD5D0'

/** Roles that start a new PDF page, so none is split across two. A test checks the page count. */
const PAGE_STARTS = new Set(['bootiq', 'spendee'])

const SIZE = 9.5
const DATE_COLUMN = 74

/**
 * The PDF renderer puts a fixed 8pt under every text block and has no option
 * for it. A spacer is an empty 12pt line plus its height, so this one takes
 * its own line back and `points` more.
 */
const SPACER_LINE = 19.7
const pullUp = (points: number): DocNode => Spacer({ height: -(SPACER_LINE + points) })

const bullet = (text: string): DocNode =>
  Row({
    children: [
      Column({
        width: 10,
        children: Text({ size: SIZE, color: PINE, lineHeight: 1.25, children: '•' }),
      }),
      Column({ children: Text({ size: SIZE, color: MIST, lineHeight: 1.25, children: text }) }),
    ],
  })

const printPoints = (points: readonly string[]): DocNode[] =>
  points.flatMap((p, i) => (i === 0 ? [bullet(p)] : [pullUp(6), bullet(p)]))

const roleNodes = (role: Role, layout: ResumeLayout): DocNode[] => {
  const title = `${role.title}, ${role.company}`

  if (layout === 'flow') {
    return [
      Heading({ level: 3, color: INK, children: title }),
      Text({
        color: PINE,
        bold: true,
        children: `${yearsOf(role)}${role.contract ? ' · Contract' : ''}`,
      }),
      Text({ color: MIST, italic: true, children: role.about }),
      List({ children: role.points.map((p) => ListItem({ children: p })) }),
    ]
  }

  return [
    ...(PAGE_STARTS.has(role.id) ? [PageBreak({})] : []),
    Row({
      children: [
        Column({
          width: DATE_COLUMN,
          children: [
            Text({
              size: SIZE,
              color: PINE,
              bold: true,
              lineHeight: 1.25,
              children: yearsOf(role),
            }),
            ...(role.contract
              ? [pullUp(7), Text({ size: 8.5, color: MIST, children: 'Contract' })]
              : []),
          ],
        }),
        Column({
          children: [
            Text({ size: 11, color: INK, bold: true, lineHeight: 1.15, children: title }),
            pullUp(6),
            Text({ size: SIZE, color: MIST, italic: true, lineHeight: 1.25, children: role.about }),
            pullUp(4),
            ...printPoints(role.points),
          ],
        }),
      ],
    }),
  ]
}

const heading = (text: string, layout: ResumeLayout): DocNode[] =>
  layout === 'print'
    ? [
        Divider({ color: LINE, thickness: 0.75 }),
        Heading({ level: 5, color: PINE, children: text }),
      ]
    : [Heading({ level: 2, color: PINE, children: text })]

/** `label` in the date column, `text` beside it. */
const fact = (label: string, text: string, layout: ResumeLayout, width = DATE_COLUMN): DocNode =>
  layout === 'print'
    ? Row({
        children: [
          Column({
            width,
            children: Text({
              size: SIZE,
              color: PINE,
              bold: true,
              lineHeight: 1.25,
              children: label,
            }),
          }),
          Column({ children: Text({ size: SIZE, color: MIST, lineHeight: 1.25, children: text }) }),
        ],
      })
    : Text({ color: MIST, children: `${label}: ${text}` })

const tight = (nodes: DocNode[], layout: ResumeLayout): DocNode[] =>
  layout === 'print' ? nodes.flatMap((n, i) => (i === 0 ? [n] : [pullUp(5), n])) : nodes

export function resumeDocument(layout: ResumeLayout) {
  const print = layout === 'print'
  const link = (href: string, label: string) => Link({ href, color: PINE, children: label })
  const contacts = [
    link(`mailto:${profile.email}`, profile.email),
    link(SITE, profile.site),
    ...socials.filter((s) => s.id !== 'x').map((s) => link(s.href, s.handle)),
  ]

  return Document({
    title: `${profile.name}, resume`,
    author: profile.name,
    subject: profile.role,
    keywords: ['product engineer', 'frontend', 'TypeScript', 'React', 'Pyreon', 'design systems'],
    language: 'en',
    children: Page({
      size: 'A4',
      margin: [40, 36, 40, 36],
      children: [
        Heading({ level: 1, color: INK, children: profile.name }),
        ...(print ? [pullUp(3)] : []),
        Text({
          size: print ? 11.5 : 12,
          color: INK,
          bold: true,
          children: `${profile.role}. ${profile.location}.`,
        }),
        ...(print
          ? [
              Row({
                gap: 8,
                children: contacts.map((c) => Column({ width: 'auto', children: c })),
              }),
              Spacer({ height: -8 }),
            ]
          : contacts.map((c) => Text({ children: c }))),
        Text({ size: print ? 10 : 12, color: MIST, lineHeight: 1.35, children: profile.summary }),

        ...heading('Open source', layout),
        Section({ children: openSourceRoles.flatMap((r) => roleNodes(r, layout)) }),

        ...heading('Experience', layout),
        Section({ children: roles.flatMap((r) => roleNodes(r, layout)) }),

        ...heading('Skills', layout),
        ...tight(
          skills.map((s) => fact(s.label, s.items.join(', '), layout, 130)),
          layout,
        ),

        ...heading('Education', layout),
        ...tight(
          education.map((e) => fact(e.years, `${e.school}. ${e.field}.`, layout)),
          layout,
        ),

        ...heading('Languages', layout),
        Text({
          size: print ? SIZE : 12,
          color: MIST,
          children: languages.map((l) => `${l.name} (${l.level})`).join(', '),
        }),
      ],
    }),
  })
}
