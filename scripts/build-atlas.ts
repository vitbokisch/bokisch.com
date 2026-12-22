/**
 * Builds the design system's workbench into the site, at /design-system/.
 * Run it after `zero build`, which empties `dist`.
 */
import { readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

import { $, Glob } from 'bun'

import { color, type ColorKey } from '../src/theme/tokens.ts'

const BASE = '/design-system/'
const root = join(import.meta.dirname, '..')
const out = join(root, 'dist', BASE)

await $`bunx atlas build . --dir src/ui --out ${out} --base ${BASE}`
  .cwd(root)
  .env({ ...process.env, ATLAS: '1' })

// Atlas copies `public/` as well. Those files are already at the root of the site.
for (const name of await readdir(join(root, 'public'))) {
  await rm(join(out, name), { recursive: true, force: true })
}

/** The workbench's own colour variables, and the site's colours that replace them. */
const chrome: Record<string, ColorKey> = {
  bg: 'bg',
  surface: 'surface',
  surface2: 'raised',
  line: 'line',
  line2: 'lineStrong',
  text: 'ink',
  muted: 'mist',
  faint: 'fog',
  accent: 'accent',
  'accent-text': 'bg',
  glow: 'accentSoft',
  sheen: 'accentSoft',
  link: 'accent',
  well: 'well',
  'code-fg': 'ink',
}

const palette = (theme: 'light' | 'dark') =>
  Object.entries(chrome)
    .map(([name, key]) => `--atlas-${name}:${color[key][theme]}`)
    .join(';')

const font = async (style: string) => {
  const [file] = await Array.fromAsync(new Glob(`assets/InstrumentSans-${style}-*.ttf`).scan(out))
  if (!file) throw new Error(`The workbench has no Instrument Sans ${style}`)
  return BASE + file
}
const regular = await font('Regular')
const semiBold = await font('SemiBold')

// The workbench asks for these two families by name, so they are answered with the site's font.
const faces = ['Space Grotesk', 'Public Sans'].flatMap((family) => [
  `@font-face{font-family:'${family}';font-weight:400 500;font-display:swap;src:url(${regular})}`,
  `@font-face{font-family:'${family}';font-weight:600 700;font-display:swap;src:url(${semiBold})}`,
])

// `:root` twice, because the workbench adds its own colours again when it starts.
const head = [
  '<meta name="robots" content="noindex" />',
  `<style>${faces.join('')}:root:root{${palette('dark')}}:root:root[data-theme=light]{${palette('light')}}</style>`,
].join('')

for await (const page of new Glob('**/*.html').scan(out)) {
  const file = Bun.file(join(out, page))
  const html = (await file.text())
    .replaceAll(/<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>/g, '')
    .replace('</head>', `${head}</head>`)
  await Bun.write(file, html)
}
