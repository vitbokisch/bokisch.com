/**
 * Draws `src/assets/images/year.svg`: my year on GitHub as an engraved arch, the
 * kind of line work that banknotes have. It has 52 petals, one for each week, and
 * a petal is as long as that week was busy. Run `bun run year-arch` after changing
 * `github.weeks`; a test fails while the file is out of date.
 */
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

import { github } from '../src/content/projects.ts'

const FILE = join(import.meta.dirname, '../src/assets/images/year.svg')

/** Five units to a pixel at 1200px wide, so whole numbers are fine enough. */
const WIDTH = 6000
const RADIUS = 2280
const REACH = 640
const LINES = 24
/** Two waves on each line. Together they swell 52 times: 2 × 22 + 8. */
const WAVE = 22
const SWELL = 8
const POINTS = 132
const TURN = 2 * Math.PI

/** How far the petals reach at `x`, from 0 for 1 January to 1 for 31 December. */
function reach(weeks: readonly number[], x: number) {
  const at = Math.min(Math.max(x * weeks.length - 0.5, 0), weeks.length - 1)
  const i = Math.floor(at)
  const ease = (1 - Math.cos((at - i) * Math.PI)) / 2
  const here = weeks[i] ?? 0
  const value = here + ((weeks[i + 1] ?? here) - here) * ease

  return 0.05 + 0.95 * Math.sqrt(value / Math.max(...weeks))
}

function line(weeks: readonly number[], phase: number) {
  const point = (i: number): [number, number] => {
    const x = i / POINTS
    const wave =
      0.76 * Math.sin(TURN * WAVE * x + phase) +
      0.24 * Math.sin(TURN * SWELL * x - 2 * phase + Math.PI / 2)
    const r = RADIUS + REACH * reach(weeks, x) * wave
    const angle = Math.PI * (1 - x)

    return [WIDTH / 2 + r * Math.cos(angle), WIDTH / 2 - r * Math.sin(angle)]
  }
  const start = point(0)
  let [x, y] = start.map(Math.round) as [number, number]
  let path = `M${x} ${y}`

  for (let i = 1; i <= POINTS; i++) {
    const [before, here, after] = [point(i - 1), point(i), point(i + 1)]
    const control = [0, 1].map((k) => here[k as 0] - (after[k as 0] - before[k as 0]) / 6)
    const step = [(control[0] ?? 0) - x, (control[1] ?? 0) - y, here[0] - x, here[1] - y]
    path += `s${step.map(Math.round).join(' ').replaceAll(' -', '-')}`
    x += Math.round(here[0] - x)
    y += Math.round(here[1] - y)
  }

  return path
}

export function yearArch(weeks: readonly number[]) {
  const lines = Array.from({ length: LINES }, (_, i) => line(weeks, (TURN * i) / LINES))

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${WIDTH / 2}" fill="none" stroke="#000" stroke-width="3.4"><path d="${lines.join('')}"/></svg>\n`
}

if (import.meta.main) await writeFile(FILE, yearArch(github.weeks))
