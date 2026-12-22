/**
 * Draws the share images: `public/og.png` for the site and one per blog post
 * in `public/og`. Run `bun run share-images` after adding or renaming a post
 * and commit the result; a test fails while a post has no image.
 */
import { mkdir, readdir, readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

import sharp from 'sharp'

import { profile } from '../src/content/profile.ts'
import { color } from '../src/theme/tokens.ts'

const root = join(import.meta.dirname, '..')
const WIDTH = 1200
const HEIGHT = 630
const HORIZON = 524
const MARGIN = 72

const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

/** Text as an image layer. Sizes are in px: at 72 dpi, one Pango point is one pixel. */
const text = (
  value: string,
  opts: { size: number; fill: string; width: number; bold?: boolean; spacing?: number },
) =>
  sharp({
    text: {
      text: `<span foreground="${opts.fill}" letter_spacing="${Math.round((opts.spacing ?? 0) * 1024)}">${escape(value)}</span>`,
      font: `Instrument Sans ${opts.bold ? 'SemiBold ' : ''}${opts.size}`,
      fontfile: join(
        root,
        `src/assets/fonts/InstrumentSans-${opts.bold ? 'SemiBold' : 'Regular'}.ttf`,
      ),
      width: opts.width,
      dpi: 72,
      rgba: true,
      spacing: opts.bold ? -Math.round(opts.size * 0.1) : 4,
    },
  })
    .png()
    .toBuffer()

/** A headline in the narrowest box that doesn't cost it a line, so no word stands alone on the last one. */
const headline = async (value: string, size: number) => {
  const at = async (width: number) => {
    const input = await text(value, {
      size,
      fill: color.strong.dark,
      width,
      bold: true,
      spacing: -size * 0.045,
    })
    return { input, height: (await sharp(input).metadata()).height ?? 0 }
  }
  let best = await at(WIDTH - 2 * MARGIN)
  const lines = Math.round(best.height / size)

  for (let width = WIDTH - 2 * MARGIN - 40; width > 400; width -= 40) {
    const next = await at(width)
    if (Math.round(next.height / size) > lines) break
    best = next
  }

  return best.input
}

const LINE = `M0 ${HORIZON}H150c40 0 50 -34 84 -34s46 58 82 58 44 -44 76 -44 38 26 64 26 34 -6 60 -6H${WIDTH}`

const svg = (body: string) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${body}</svg>`,
  )

/** The studio light of the hero, dark theme. */
const backdrop = svg(`<defs>
  <radialGradient id="light" gradientUnits="userSpaceOnUse" cx="470" cy="290" r="640" gradientTransform="matrix(1 0 0 .7 0 87)">
    <stop offset="0" stop-color="#3B404B"/><stop offset=".58" stop-color="#1D2026"/><stop offset="1" stop-color="${color.bg.dark}"/>
  </radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#light)"/>`)

/** The line, and the ground that hides everything below it. */
const ground = svg(`<path d="${LINE}V${HEIGHT}H0Z" fill="${color.bg.dark}"/>
  <path d="${LINE}" fill="none" stroke="${color.accent.dark}" stroke-width="4"/>`)

type Layer = { input: Buffer; left: number; top: number }

const draw = async (file: string, layers: Layer[]) => {
  const byline = await text(profile.site, { size: 26, fill: color.mist.dark, width: 700 })

  await sharp(backdrop)
    .composite([...layers, { input: byline, left: MARGIN, top: HORIZON + 42 }])
    .png({ quality: 92, compressionLevel: 9 })
    .toFile(file)
  console.log(file.replace(`${root}/`, ''))
}

/** The site's own image is its hero: the portrait in the gap between the two names. */
async function drawSite() {
  const name = { size: 188, fill: color.strong.dark, width: 900, bold: true, spacing: -12 }
  const [first, last, claim, photo] = await Promise.all([
    text('Vít', name),
    text('Bokisch', name),
    text('I ship products. I build frameworks.', {
      size: 36,
      fill: color.strong.dark,
      width: 900,
      spacing: -0.9,
    }),
    sharp(join(root, 'src/assets/images/vit-profile.png')).resize({ width: 440 }).png().toBuffer(),
  ])
  const { height: photoHeight = 0 } = await sharp(photo).metadata()
  const { width: lastWidth = 0, height: lastHeight = 0 } = await sharp(last).metadata()
  const { height: firstHeight = 0 } = await sharp(first).metadata()
  const baseline = 330

  await draw(join(root, 'public/og.png'), [
    { input: claim, left: MARGIN - 4, top: 64 },
    { input: first, left: MARGIN - 12, top: baseline - firstHeight },
    { input: last, left: WIDTH - MARGIN - lastWidth, top: baseline - lastHeight },
    { input: photo, left: 232, top: HORIZON - photoHeight + 8 },
    { input: ground, left: 0, top: 0 },
  ])
}

await mkdir(join(root, 'public/og'), { recursive: true })
await drawSite()

const posts = join(root, 'src/content/blog')

for (const post of await readdir(posts)) {
  const title = (await readFile(join(posts, post), 'utf8')).match(/^title: (.+)$/m)?.[1]
  if (!title) continue

  const heading = await headline(title, 92)
  await draw(join(root, 'public/og', `${basename(post, '.md')}.png`), [
    { input: ground, left: 0, top: 0 },
    { input: heading, left: MARGIN, top: MARGIN },
  ])
}
