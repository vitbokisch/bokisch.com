/**
 * Builds the design system's workbench into the site, at /design-system/.
 * Run it after `zero build`, which empties `dist`.
 */
import { readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'

import { $, Glob } from 'bun'

import { SITE } from '../src/content/profile.ts'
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

/**
 * The site's own font files and the preload of the main one, read from the built home page. The
 * workbench asks for two other families by name, so those get the same files.
 */
const home = await Bun.file(join(root, 'dist/index.html')).text()
const faces = home.match(/@font-face\s*\{[^}]*woff2[^}]*\}/g) ?? []
const preload = home.match(/<link rel="preload"[^>]*as="font"[^>]*>/)?.[0]
if (faces.length === 0 || !preload) throw new Error('The home page declares no fonts')
const fonts = ['Instrument Sans', 'Space Grotesk', 'Public Sans', 'JetBrains Mono'].flatMap(
  (family) => {
    const source = family === 'JetBrains Mono' ? family : 'Instrument Sans'
    return faces.filter((f) => f.includes(`'${source}'`)).map((f) => f.replace(source, family))
  },
)

/** A script and everything it imports, so that the browser can fetch them all at once. */
async function chain(file: string, seen = new Set<string>()): Promise<Set<string>> {
  if (seen.has(file)) return seen
  seen.add(file)
  const code = await Bun.file(join(out, 'assets', file)).text()
  for (const [, name] of code.matchAll(/(?:from|import)\s*"\.\/([^"]+\.js)"/g)) {
    if (name) await chain(name, seen)
  }
  return seen
}
const [shell] = await Array.fromAsync(new Glob('shell-*.js').scan(join(out, 'assets')))
if (!shell) throw new Error('The workbench has no shell script')
const scripts = [...(await chain(shell))].map((f) => `${BASE}assets/${f}`)

// `:root` twice, because the workbench adds its own colours again when it starts.
// The workbench draws itself in the browser. Until it has, the page shows its title and description.
const intro =
  '.intro{position:fixed;inset:0 0 auto;padding:14px 20px;font:15px/1.5 Instrument Sans,system-ui,sans-serif;color:var(--atlas-muted)}.intro b{color:var(--atlas-text)}#app:not(:empty)~.intro{display:none}'
const styles = `<style>${intro}${fonts.join('')}:root:root{${palette('dark')}}:root:root[data-theme=light]{${palette('light')}}</style>`

for await (const page of new Glob('**/*.html').scan(out)) {
  const file = Bun.file(join(out, page))
  const name = page.includes('/') ? page.split('/')[0]?.replaceAll('-', ' ') : undefined
  const about = name
    ? `The ${name} component of bokisch.com, with its sizes, states and variants to try out.`
    : 'The components bokisch.com is built from, with their sizes, states and variants to try out.'
  let html = (await file.text()).replaceAll(
    /<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>/g,
    '',
  )
  const head = [
    `<meta name="description" content="${about}" />`,
    `<link rel="canonical" href="${SITE}${BASE}" />`,
    preload,
    ...scripts
      .filter((src) => !html.includes(src))
      .map((src) => `<link rel="modulepreload" crossorigin href="${src}">`),
    styles,
  ]
  html = html
    .replace('</head>', `${head.join('')}</head>`)
    .replace(
      '<div id="app"></div>',
      `<div id="app"></div><p class="intro"><b>bokisch.com design system</b><br />${about}</p>`,
    )
  // The entry starts once the browser reports that the intro is painted. A background tab paints nothing, hence the timeout.
  html = html.replace(
    /<script type="module" crossorigin src="([^"]+)"><\/script>/,
    (_, src: string) =>
      `<link rel="modulepreload" crossorigin href="${src}"><script type="module">let app;const start=()=>{app??=import("${src}")};new PerformanceObserver(start).observe({type:"paint",buffered:true});setTimeout(start,300)</script>`,
  )
  if (!html.includes('class="intro"') || !html.includes('PerformanceObserver')) {
    throw new Error(`The markup of ${page} has changed, so its intro would not show`)
  }
  await Bun.write(file, html)
}

// The uncompressed fonts are for `atlas dev` only.
for await (const file of new Glob('assets/*.ttf').scan(out)) await rm(join(out, file))
