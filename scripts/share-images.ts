/**
 * Draws the share images: `public/og.png` for the site and one per blog post
 * in `public/og`. Run `bun run share-images` after adding or renaming a post
 * and commit the result; a test fails while a post has no image.
 */
import { mkdir, readdir, readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

import sharp from 'sharp'

import { profile } from '../src/content/profile.ts'
import { github } from '../src/content/projects.ts'
import { color } from '../src/theme/tokens.ts'
import { yearArch } from './year-arch.ts'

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

/** Dark metal, like the contact section. */
const backdrop = svg(`<defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2=".55">
    <stop offset="0" stop-color="#1B1D21"/><stop offset=".3" stop-color="#2C3036"/><stop offset=".56" stop-color="#1A1C20"/><stop offset=".8" stop-color="#282B31"/><stop offset="1" stop-color="#15171A"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#metal)"/>`)

/** The soft light behind the portrait. */
const halo =
  svg(`<defs><radialGradient id="halo" gradientUnits="userSpaceOnUse" cx="950" cy="330" r="380">
    <stop offset="0" stop-color="#C4CEDC" stop-opacity=".34"/><stop offset=".45" stop-color="#A0AABA" stop-opacity=".17"/><stop offset="1" stop-color="#78828F" stop-opacity="0"/>
  </radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#halo)"/>`)

/** The year's arch behind the portrait, in the colours it has on the dark page. */
const ARCH = 780
const CENTRE = 970

const arch = async () => {
  const lines = await sharp(Buffer.from(yearArch(github.weeks)))
    .resize({ width: ARCH })
    .png()
    .toBuffer()
  const whole = await sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${ARCH}" height="${ARCH / 2}"><defs><linearGradient id="m">
      <stop offset="0" stop-color="#6B727D"/><stop offset=".4" stop-color="#C3C9D2"/><stop offset=".62" stop-color="#D3B8AC"/><stop offset=".88" stop-color="${color.accent.dark}"/>
    </linearGradient></defs><rect width="100%" height="100%" fill="url(#m)"/></svg>`),
  )
    .composite([{ input: lines, blend: 'dest-in' }])
    .png()
    .toBuffer()

  return sharp(whole)
    .extract({ left: 0, top: 0, width: WIDTH - (CENTRE - ARCH / 2), height: ARCH / 2 })
    .toBuffer()
}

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

/** The site's own image is its hero: the words on the left, the portrait on the right. */
async function drawSite() {
  const line = { size: 74, width: 900, bold: true, spacing: -3.6 }
  const [name, ship, build, photo] = await Promise.all([
    text(profile.name, { size: 34, fill: color.strong.dark, width: 700, spacing: -0.7 }),
    text('I ship products.', { ...line, fill: color.strong.dark }),
    text('I build frameworks.', { ...line, fill: '#B9C0CA' }),
    sharp(join(root, 'src/assets/images/vit-profile.png')).resize({ width: 470 }).png().toBuffer(),
  ])
  const { height = 0 } = await sharp(photo).metadata()

  await draw(join(root, 'public/og.png'), [
    { input: halo, left: 0, top: 0 },
    { input: await arch(), left: CENTRE - ARCH / 2, top: HORIZON - ARCH / 2 },
    { input: photo, left: WIDTH - 470 - 14, top: HORIZON - height + 8 },
    { input: name, left: MARGIN, top: 190 },
    { input: ship, left: MARGIN, top: 260 },
    { input: build, left: MARGIN, top: 340 },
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
