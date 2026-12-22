/**
 * Draws the share images: `public/og.png` for the site and one per blog post
 * in `public/og`. Run `bun run share-images` after adding or renaming a post
 * and commit the result; a test fails while a post has no image.
 */
import { mkdir, readdir, readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

import sharp from 'sharp'

import { profile } from '../src/content/profile.ts'
import { color, LAMP } from '../src/theme/tokens.ts'

const root = join(import.meta.dirname, '..')
const WIDTH = 1200
const HEIGHT = 630
const HORIZON = 540
const MARGIN = 72

const fontFile = (name: string) => join(root, 'src/assets/fonts', `${name}.ttf`)
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

/** Text as an image layer. Sizes are in px: at 72 dpi, one Pango point is one pixel. */
const text = (
  value: string,
  opts: { size: number; fill: string; width: number; display?: boolean; spacing?: number },
) =>
  sharp({
    text: {
      text: `<span foreground="${opts.fill}" letter_spacing="${Math.round((opts.spacing ?? 0) * 1024)}">${escape(value)}</span>`,
      font: `${opts.display ? 'Funnel Display SemiBold' : 'Funnel Sans'} ${opts.size}`,
      fontfile: fontFile(opts.display ? 'FunnelDisplay-SemiBold' : 'FunnelSans-Regular'),
      width: opts.width,
      dpi: 72,
      rgba: true,
      spacing: opts.display ? -Math.round(opts.size * 0.12) : 4,
    },
  })
    .png()
    .toBuffer()

/** The ground, and the line at the top of it with one pluck travelling along. */
const ground =
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs><path id="line" d="M0 ${HORIZON}H150c40 0 50 -34 84 -34s46 58 82 58 44 -44 76 -44 38 26 64 26 34 -6 60 -6H${WIDTH}"/></defs>
  <use href="#line" fill="none" stroke="${LAMP}" stroke-width="6"/>
  <path d="M0 ${HORIZON}H150c40 0 50 -34 84 -34s46 58 82 58 44 -44 76 -44 38 26 64 26 34 -6 60 -6H${WIDTH}V${HEIGHT}H0Z" fill="${color.pine.light}"/>
  <use href="#line" fill="none" stroke="${LAMP}" stroke-width="6"/>
</svg>`)

async function draw(file: string, title: string, size: number, portrait: boolean) {
  const width = portrait ? 700 : WIDTH - MARGIN * 2
  const [heading, byline] = await Promise.all([
    text(title, { size, fill: color.onField.light, width, display: true, spacing: -size * 0.035 }),
    text(`${profile.name}   ${profile.site}`, { size: 26, fill: color.onPine.light, width: 700 }),
  ])
  const photo = await sharp(join(root, 'src/assets/images/vit-profile.png'))
    .resize({ width: 480 })
    .png()
    .toBuffer()
  const photoHeight = (await sharp(photo).metadata()).height ?? 0

  await sharp({
    create: { width: WIDTH, height: HEIGHT, channels: 4, background: color.field.light },
  })
    .composite([
      ...(portrait
        ? [{ input: photo, left: WIDTH - 480 - 40, top: HORIZON - photoHeight + 6 }]
        : []),
      { input: ground, left: 0, top: 0 },
      { input: heading, left: MARGIN, top: MARGIN },
      { input: byline, left: MARGIN, top: HORIZON + 36 },
    ])
    .png({ palette: true, quality: 90 })
    .toFile(file)
  console.log(file.replace(`${root}/`, ''))
}

await mkdir(join(root, 'public/og'), { recursive: true })
await draw(join(root, 'public/og.png'), 'I ship products.\nI build frameworks.', 78, true)

const posts = join(root, 'src/content/blog')

for (const post of await readdir(posts)) {
  const title = (await readFile(join(posts, post), 'utf8')).match(/^title: (.+)$/m)?.[1]
  if (title) await draw(join(root, 'public/og', `${basename(post, '.md')}.png`), title, 92, false)
}
