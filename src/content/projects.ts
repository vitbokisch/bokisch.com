import type { GlyphName } from '../ui/glyph.tsx'

export interface Project {
  name: string
  text: string
  href: string
  glyph?: GlyphName
}

/** Pyreon's packages, by what you would reach for them to do. Descriptions follow the package docs. */
export const pyreonParts: readonly Project[] = [
  {
    name: 'Reactivity and compiler',
    glyph: 'reactivity',
    text: 'Signals, plus a JSX compiler that wires each one to the DOM node that reads it.',
    href: 'https://pyreon.dev/docs/reactivity',
  },
  {
    name: 'Zero',
    glyph: 'zero',
    text: 'The full-stack framework: file routes, static pages, server rendering, islands and API routes.',
    href: 'https://pyreon.dev/docs/zero',
  },
  {
    name: 'Router',
    glyph: 'router',
    text: 'Typed routes with loaders and guards, on the server and in the browser.',
    href: 'https://pyreon.dev/docs/router',
  },
  {
    name: 'Document',
    glyph: 'document',
    text: 'One document tree, twenty output formats. It writes the resume files on this site.',
    href: 'https://pyreon.dev/docs/document',
  },
  {
    name: 'UI system',
    glyph: 'design',
    text: 'Styler, rocketstyle, elements and unistyle: typed, themeable components, including the ones on this page.',
    href: 'https://pyreon.dev/docs/rocketstyle',
  },
  {
    name: 'Forms, tables, charts',
    glyph: 'charts',
    text: 'The application layer, from validation and data fetching to canvas and SVG charts.',
    href: 'https://pyreon.dev/docs/package-catalog',
  },
  {
    name: 'Multiplatform',
    glyph: 'native',
    text: 'The same TSX compiled to SwiftUI and Jetpack Compose. Experimental.',
    href: 'https://pyreon.dev/docs/multiplatform',
  },
  {
    name: 'Lint, MCP, Atlas',
    glyph: 'mcp',
    text: 'Tools that check code as it is written, by people or by an AI assistant.',
    href: 'https://pyreon.dev/docs/mcp',
  },
]

export const vitusLabsParts: readonly Project[] = [
  {
    name: 'Rocketstyle',
    text: 'Component variants as dimensions: states, sizes, variants and light or dark, typed end to end.',
    href: 'https://vitus-labs.com/docs/rocketstyle',
  },
  {
    name: 'Styler',
    text: 'A 7 KB CSS-in-JS engine with the styled-components API and React 19 server rendering.',
    href: 'https://vitus-labs.com/docs/styler',
  },
  {
    name: 'Elements',
    text: 'Element, Text, List, Overlay and Portal: the primitives every other component starts from.',
    href: 'https://vitus-labs.com/docs/elements',
  },
  {
    name: 'Kinetic',
    text: 'Enter and leave animation on CSS transitions, with ready-made presets.',
    href: 'https://vitus-labs.com/docs/kinetic',
  },
  {
    name: 'Connectors',
    text: 'One call picks the CSS engine: styler, styled-components, Emotion or React Native.',
    href: 'https://vitus-labs.com/docs/connectors',
  },
  {
    name: 'Tools',
    text: 'Shared Rolldown, Vitest, Storybook, TypeScript and monorepo tooling.',
    href: 'https://vitus-labs.com/docs/tools-rolldown',
  },
]

/** The bundle benchmark in Pyreon's BENCHMARKS.md, refreshed on 24 November 2026: gzipped KB. */
export const bundleSizes = [
  { label: 'Solid', value: 7.7 },
  { label: 'Pyreon', value: 18.5, tone: 'ember' },
  { label: 'React 19', value: 69.6 },
] as const

/** What one component file compiles to. */
export const targets = [
  { name: 'Web', note: 'Server, static, islands' },
  { name: 'iOS', note: 'SwiftUI, experimental' },
  { name: 'Android', note: 'Compose, experimental' },
] as const

/** Picks from the two project blogs, Pyreon's first. */
export const elsewhere: readonly {
  title: string
  href: string
  label: 'pyreon.dev' | 'vitus-labs.com'
}[] = [
  {
    title: 'How to make a codebase safe for AI coding agents: a practical setup',
    href: 'https://pyreon.dev/blog/make-a-codebase-safe-for-ai-coding-agents',
    label: 'pyreon.dev',
  },
  {
    title: 'How to evaluate a young framework before you bet a product on it',
    href: 'https://pyreon.dev/blog/how-to-evaluate-a-young-framework',
    label: 'pyreon.dev',
  },
  {
    title: 'Migrating a frontend without stopping feature work: an incremental plan',
    href: 'https://pyreon.dev/blog/migrating-a-frontend-without-stopping-feature-work',
    label: 'pyreon.dev',
  },
  {
    title: 'We proved our list animation wrong, then right',
    href: 'https://vitus-labs.com/blog/model-checking-a-list',
    label: 'vitus-labs.com',
  },
  {
    title: 'Your modal leaks focus in Safari',
    href: 'https://vitus-labs.com/blog/safari-tab-focus-trap',
    label: 'vitus-labs.com',
  },
  {
    title: 'A design system in an afternoon',
    href: 'https://vitus-labs.com/blog/design-system-in-an-afternoon',
    label: 'vitus-labs.com',
  },
]

/**
 * My account on GitHub, counted on `date`, private repositories included.
 * `years`, `weeks` and the first three facts are its contribution calendar.
 * `changes` are the pull requests merged in 2026 (5,571) and the commits that went
 * to main without one (4,991). `commits` are the ones inside those pull requests,
 * without merges, and the direct ones.
 */
export const github = {
  date: '2026-12-23',
  changes: 10562,
  years: [
    { label: '2023', value: 579 },
    { label: '2024', value: 1238 },
    { label: '2025', value: 1292 },
    { label: '2026', value: 21437, accent: true },
  ],
  /** Contributions in each week of 2026. The arch on the site is drawn from these. */
  weeks: [
    11, 15, 14, 37, 90, 88, 22, 19, 34, 131, 504, 958, 247, 206, 448, 295, 821, 143, 570, 947, 605,
    1138, 634, 332, 716, 374, 902, 1032, 782, 436, 587, 351, 573, 147, 573, 546, 333, 161, 598, 613,
    191, 261, 351, 281, 729, 477, 501, 411, 151, 346, 705, 0,
  ],
  facts: [
    { value: '89', label: 'contributions on an average active day. In 2025 it was 8' },
    { value: '242', label: 'active days, up from 171' },
    { value: '392', label: 'contributions on the busiest day. In 2025 it was 22' },
    {
      value: '10,500+',
      label: 'changes merged: 5,571 pull requests, and 4,991 commits straight to main',
    },
    { value: '18,000+', label: 'commits, counted before they were squashed' },
    { value: '11.2M', label: 'lines added or removed in those changes' },
  ],
} as const

/** What this site uses, and for what. A test checks that each package is a real dependency. */
export const colophon: readonly { name: string; use: string }[] = [
  {
    name: '@pyreon/zero',
    use: 'Static pages, routes, fonts, images, sitemap and the dark mode script',
  },
  {
    name: '@pyreon/zero-content',
    use: 'The blog: markdown, tags, highlighted code and the RSS feed',
  },
  {
    name: '@pyreon/document',
    use: 'The resume as PDF, Word, Markdown and plain text, from one tree',
  },
  {
    name: '@pyreon/rocketstyle',
    use: 'Every static component, on @pyreon/elements, unistyle and styler',
  },
  { name: '@pyreon/command', use: 'The command menu, with shortcuts from @pyreon/hotkeys' },
  {
    name: '@pyreon/reactivity',
    use: 'The signals behind the line on the home page and the price demo',
  },
  { name: '@pyreon/toast', use: 'The confirmation when you copy something' },
  { name: '@pyreon/atlas', use: 'Stories for the design system, derived from its components' },
  {
    name: '@pyreon/lint',
    use: 'Checks the source in CI, with rules for signals, islands and static pages',
  },
]
