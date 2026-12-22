/**
 * Checks the built site in `dist`: every internal link, image, script and
 * `#anchor` must exist. `--external` also requests the links to other sites.
 */
import { existsSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { Glob } from 'bun'

import { SITE } from '../src/content/profile.ts'

const dist = join(import.meta.dirname, '../dist')
const problems: string[] = []
const external = new Map<string, string>()
const ids = new Map<string, Set<string>>()

const load = async (file: string) => {
  const html = await Bun.file(join(dist, file)).text()
  ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1] as string)))
  return html
}

/** The file GitHub Pages serves for a path, or undefined. */
const served = (path: string): string | undefined => {
  const file = decodeURIComponent(path).replace(/^\//, '')
  const full = join(dist, file)
  if (existsSync(full) && statSync(full).isFile()) return file
  const index = join(file, 'index.html')

  return existsSync(join(dist, index)) ? index : undefined
}

const pages = [...new Glob('**/*.html').scanSync(dist)]
const html = new Map(await Promise.all(pages.map(async (p) => [p, await load(p)] as const)))

for (const [page, source] of html) {
  const from = new URL(page.replace(/index\.html$/, ''), `${SITE}/`)

  for (const [, attr, raw] of source.matchAll(/\s(href|src|content)="([^"]+)"/g)) {
    const value = (raw as string).replaceAll('&amp;', '&')
    if (attr === 'content' && !value.startsWith(SITE)) continue
    if (/^(mailto:|data:|javascript:)/.test(value)) continue

    const url = new URL(value, from)

    if (url.origin !== SITE) {
      if (attr === 'href') external.set(url.href, page)
      continue
    }

    const file = served(url.pathname)

    if (!file) problems.push(`${page}: ${value} does not exist`)
    else if (url.hash && !ids.get(file)?.has(decodeURIComponent(url.hash.slice(1)))) {
      problems.push(`${page}: no ${url.hash} on ${url.pathname}`)
    }
    // GitHub Pages redirects /resume to /resume/, which costs a round trip.
    else if (attr === 'href' && file.endsWith('index.html') && !url.pathname.endsWith('/')) {
      problems.push(`${page}: ${value} should end in a slash`)
    }
  }
}

if (process.argv.includes('--external')) {
  await Promise.all(
    [...external].map(async ([url, page]) => {
      const res = await fetch(url, {
        headers: { 'user-agent': 'Mozilla/5.0' },
        signal: AbortSignal.timeout(20_000),
      }).catch((e: Error) => e)
      // LinkedIn answers every automated request with 999.
      if (res instanceof Error) problems.push(`${page}: ${url} failed (${res.message})`)
      else if (!res.ok && res.status !== 999) {
        problems.push(`${page}: ${url} answered ${res.status}`)
      }
    }),
  )
}

console.log(
  `${pages.length} pages, ${external.size} external links${process.argv.includes('--external') ? ' requested' : ' (not requested)'}`,
)

if (problems.length > 0) {
  process.stderr.write(`${[...new Set(problems)].join('\n')}\n`)
  process.exit(1)
}
