import { dependencies } from '../../package.json'

/** The Pyreon release this site is built with. */
export const PYREON_VERSION = dependencies['@pyreon/core']

export interface Project {
  name: string
  text: string
  href: string
}

/** Pyreon's packages, by what you would reach for them to do. Descriptions follow the package docs. */
export const pyreonParts: readonly Project[] = [
  {
    name: 'Reactivity and compiler',
    text: 'Signals, plus a JSX compiler that wires each one to the DOM node that reads it.',
    href: 'https://pyreon.dev/docs/reactivity',
  },
  {
    name: 'Zero',
    text: 'The full-stack framework: file routes, static pages, server rendering, islands and API routes.',
    href: 'https://pyreon.dev/docs/zero',
  },
  {
    name: 'Router',
    text: 'Typed routes with loaders and guards, on the server and in the browser.',
    href: 'https://pyreon.dev/docs/router',
  },
  {
    name: 'Document',
    text: 'One document tree, twenty output formats. It writes the resume files on this site.',
    href: 'https://pyreon.dev/docs/document',
  },
  {
    name: 'UI system',
    text: 'Styler, rocketstyle, elements and unistyle: typed, themeable components, including the ones on this page.',
    href: 'https://pyreon.dev/docs/rocketstyle',
  },
  {
    name: 'Forms, tables, charts',
    text: 'The application layer, from validation and data fetching to canvas and SVG charts.',
    href: 'https://pyreon.dev/docs/package-catalog',
  },
  {
    name: 'Multiplatform',
    text: 'The same TSX compiled to SwiftUI and Jetpack Compose. Experimental.',
    href: 'https://pyreon.dev/docs/multiplatform',
  },
  {
    name: 'Lint, MCP, Atlas',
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

/** Longer pieces published on the Pyreon blog. */
export const elsewhere: readonly { title: string; href: string; date: string }[] = [
  {
    title: 'Migrating a frontend without stopping feature work: an incremental plan',
    href: 'https://pyreon.dev/blog/migrating-a-frontend-without-stopping-feature-work',
    date: '2026-12-19',
  },
  {
    title: 'How to evaluate a young framework before you bet a product on it',
    href: 'https://pyreon.dev/blog/how-to-evaluate-a-young-framework',
    date: '2026-12-15',
  },
  {
    title: 'How to make a codebase safe for AI coding agents: a practical setup',
    href: 'https://pyreon.dev/blog/make-a-codebase-safe-for-ai-coding-agents',
    date: '2026-12-13',
  },
]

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
  { name: '@pyreon/format', use: 'Dates' },
  {
    name: '@pyreon/lint',
    use: 'Checks the source in CI, with rules for signals, islands and static pages',
  },
]
