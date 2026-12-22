/**
 * What Atlas needs to know about the design system in src/ui. The stories are
 * derived from the components' own axes (size, variant, state, tone); this file
 * adds the theme, the page around each story, and content for the components
 * that render nothing without it.
 *
 * Plain values and no JSX: `atlas scan` imports this file outside of Vite.
 */
import type { AtlasWrapperProps } from '@pyreon/atlas/core'
import { h, type VNodeChild } from '@pyreon/core'
import { PyreonUI } from '@pyreon/ui-core'

import { bundleSizes, github } from './src/content/projects'
import { cssVars, theme } from './src/theme/theme'
import { Card, CellLink, Chip, Copy, ExhibitCell, Heading, RowLink } from './src/ui'
import { islandCss } from './src/ui/island-css'

export { theme }

export const title = 'bokisch.com design system'

/** The site gets its font from Zero's font plugin. `atlas dev` has no Zero, so it takes the resume's files; scripts/build-atlas.ts adds the site's. */
const face = (weight: number, file: URL) =>
  `@font-face{font-family:Instrument Sans;font-weight:${weight};src:url(${file.href})}`

const devFonts = [
  face(400, new URL('./src/assets/fonts/InstrumentSans-Regular.ttf', import.meta.url)),
  face(600, new URL('./src/assets/fonts/InstrumentSans-SemiBold.ttf', import.meta.url)),
]

/** The drawing behind `Arch`. On the site these variables are in site.css. */
const year = `:root{--year:url(${new URL('./src/assets/images/year.svg', import.meta.url).href});--drawn:180deg}`

const css = [...(import.meta.env?.PROD ? [] : devFonts), cssVars, year, islandCss()].join('')

/** The provider, the colour variables, and an element for `data-theme` to switch them on. */
export function wrapper(props: AtlasWrapperProps): VNodeChild {
  return h(
    PyreonUI,
    { theme, ...(props.mode ? { mode: props.mode } : {}) },
    h('style', { dangerouslySetInnerHTML: { __html: css } }),
    h(
      'div',
      {
        'data-theme': () => (props.dark?.() ? 'dark' : 'light'),
        style:
          'padding: 32px; background: var(--c-bg); color: var(--c-ink); font-family: Instrument Sans, system-ui, sans-serif;',
      },
      props.children as VNodeChild,
    ),
  )
}

// Children are functions: Atlas mounts a scenario more than once, and each mount needs its own nodes.
const swatch = (n: number) => h(Card, { size: 'small' }, h(Copy, null, `Item ${n}`))
const swatches = (count: number) => () => Array.from({ length: count }, (_, i) => swatch(i + 1))

const text = (title: string, body: string) => () => [
  h(Heading, { tag: 'h3', size: 'title' }, title),
  h(Copy, { size: 'small', state: 'mist' }, body),
]

const CODE =
  '<pre tabindex="0"><code>export const line = signal(0)\nline.set(12)\nline() // 12</code></pre>'

const card = text('A card', 'A bordered surface.')

/** Content for the components that need some. The axes on top of it are derived. */
export const scenarios = {
  Button: [{ name: 'Default', args: { children: 'Read my resume', href: '#' } }],
  Chip: [{ name: 'Default', args: { children: 'TypeScript' } }],
  Heading: [{ name: 'Default', args: { children: 'I ship products' } }],
  Quiet: [{ name: 'Default', args: { children: 'so I built Pyreon' } }],
  Copy: [
    {
      name: 'Default',
      args: {
        children: 'In Pyreon a component runs once, and an update writes only what changed.',
      },
    },
  ],
  TextLink: [{ name: 'Default', args: { children: 'All posts', href: '#' } }],
  Numeral: [{ name: 'Default', args: { children: '3.8×' } }],
  Stat: [
    { name: 'Default', args: { value: '13+', label: 'years shipping web products' } },
    { name: 'Empty', args: { value: '0', label: 'packages' } },
  ],
  Meter: [{ name: 'Default', args: { items: bundleSizes, unit: 'KB' } }],
  Arch: [{ name: 'Default', args: { size: 'chart' } }],
  YearArch: [
    {
      name: 'Default',
      args: {
        value: github.years.at(-1)?.value.toLocaleString('en'),
        label: 'contributions',
        caption: 'One petal for each week of the year.',
        alt: 'A year on GitHub, drawn as an arch',
      },
    },
    {
      name: 'Empty',
      args: { value: '0', label: 'contributions', caption: '', alt: 'An arch without a total' },
    },
  ],
  Glyph: [{ name: 'Default', args: { name: 'pyreon' } }],
  CodeWindow: [{ name: 'Default', args: { file: 'line.ts', note: 'three lines', html: CODE } }],
  Card: [{ name: 'Default', args: { children: card } }],
  CardLink: [{ name: 'Default', args: { children: card, href: '#' } }],
  CardBody: [{ name: 'Default', args: { children: card } }],
  Cells: [
    {
      name: 'Default',
      args: {
        columns: 2,
        children: () =>
          ['Mews', 'Spendee', 'STRV', 'Cinnamon'].map((name) =>
            h('li', null, h(CellLink, { href: '#' }, text(name, 'One cell of four.'))),
          ),
      },
    },
  ],
  Exhibit: [
    {
      name: 'Default',
      args: {
        children: () => [
          h(ExhibitCell, { span: 5 }, text('Pyreon', 'A project on display.')),
          h(ExhibitCell, { span: 7 }, text('A second cell', 'Dark on either theme.')),
        ],
      },
    },
  ],
  ExhibitCell: [{ name: 'Default', args: { children: text('One cell', 'Of an exhibit.') } }],
  CellLink: [
    { name: 'Default', args: { href: '#', children: text('Mews', 'One cell, as a link.') } },
  ],
  Rows: [
    {
      name: 'Default',
      args: {
        children: () =>
          ['First post', 'Second post'].map((name) =>
            h(
              'li',
              null,
              h(
                RowLink,
                { href: '#' },
                h(Copy, { size: 'small', state: 'fog' }, '22 Dec 2026'),
                h(Heading, { tag: 'h3', size: 'card' }, name),
              ),
            ),
          ),
      },
    },
  ],
  RowLink: [{ name: 'Default', args: { href: '#', children: text('A post', 'Its date.') } }],
  Grid: [{ name: 'Default', args: { columns: 3, children: swatches(6) } }],
  Cell: [{ name: 'Default', args: { span: 1, children: () => swatch(1) } }],
  Stack: [{ name: 'Default', args: { gap: 'm', children: swatches(3) } }],
  Cluster: [
    {
      name: 'Default',
      args: { children: () => ['React', 'Pyreon', 'Bun'].map((c) => h(Chip, null, c)) },
    },
  ],
  Section: [{ name: 'Default', args: { children: () => swatch(1) } }],
  Band: [{ name: 'Default', args: { children: () => swatch(1) } }],
  Wrap: [{ name: 'Default', args: { children: () => swatch(1) } }],
  Prose: [
    {
      name: 'Default',
      args: {
        children: () => [
          h('h2', null, 'The numbers'),
          h(
            'p',
            null,
            'Markdown lands here, with ',
            h('a', { href: '#' }, 'links'),
            ' and ',
            h('code', null, 'code'),
            '.',
          ),
          h('ul', null, h('li', null, 'One'), h('li', null, 'Two')),
        ],
      },
    },
  ],
}

/** The sidebar: each group, with its components in reading order. */
const groups = {
  Actions: ['Button', 'TextLink'],
  Text: ['Heading', 'Copy', 'Quiet', 'Numeral', 'Prose', 'CodeWindow'],
  Surfaces: [
    'Card',
    'CardBody',
    'CardLink',
    'Cells',
    'CellLink',
    'Exhibit',
    'ExhibitCell',
    'Backdrop',
  ],
  Data: ['Stat', 'Meter', 'YearArch', 'Arch', 'Chip', 'Glyph'],
  Lists: ['Rows', 'RowLink'],
  Layout: ['Wrap', 'Section', 'Band', 'Stack', 'Cluster', 'Grid', 'Cell'],
}

export const pages = Object.fromEntries(
  Object.entries(groups).flatMap(([group, names]) =>
    names.map((name, i) => [name, { group, order: i + 1 }]),
  ),
)

/** The widths the layout changes at. */
export const presets = {
  viewports: [
    { id: 'full', label: 'Full', width: null },
    { id: 'phone', label: 'Phone', width: 390 },
    { id: 'tablet', label: 'Tablet', width: 820 },
  ],
}
