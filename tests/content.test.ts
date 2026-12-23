import { existsSync, readdirSync, readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { dependencies, devDependencies } from '../package.json'
import { yearArch } from '../scripts/year-arch.ts'
import { colophon, github } from '../src/content/projects.ts'
import { roles } from '../src/content/work.ts'

const POSTS = 'src/content/blog'

describe('content', () => {
  it.each(readdirSync(POSTS))('%s has its share image', (file) => {
    const slug = file.replace('.md', '')
    expect(readFileSync(`${POSTS}/${file}`, 'utf8')).toContain(`cover: /og/${slug}.png`)
    expect(existsSync(`public/og/${slug}.png`), 'run `bun run share-images`').toBe(true)
  })

  it('the colophon lists only packages this site depends on', () => {
    const installed = Object.keys({ ...dependencies, ...devDependencies })
    for (const c of colophon) expect(installed).toContain(c.name)
  })

  it('says how many roles there are correctly', () => {
    // Home and /resume both say "eleven".
    expect(roles).toHaveLength(11)
  })

  it('the weeks add up to the year, and the arch is drawn from them', () => {
    expect(github.weeks).toHaveLength(52)
    expect(github.weeks.reduce<number>((sum, n) => sum + n, 0)).toBe(github.years.at(-1)?.value)
    expect(readFileSync('src/assets/images/year.svg', 'utf8'), 'run `bun run year-arch`').toBe(
      yearArch(github.weeks),
    )
  })
})
