import { readFile } from 'node:fs/promises'

import { registerRenderer, render } from '@pyreon/document'

import { resumeDocument } from './document.ts'
import { jsonResume, type ResumeExt } from './files.ts'
import { pdfRenderer } from './pdf.ts'
import { wordRenderer } from './word.ts'

const FONTS = new URL('../assets/fonts/', import.meta.url)
const REGULAR = 'InstrumentSans-Regular.ttf'
const SEMIBOLD = 'InstrumentSans-SemiBold.ttf'

let fontsReady: Promise<void> | undefined

/** Put the site's typeface into pdfmake's in-memory file system. */
function loadFonts(): Promise<void> {
  fontsReady ??= (async () => {
    const pdfmake = (await import('pdfmake')) as unknown as {
      default: {
        sharedVirtualfs: { writeFileSync(name: string, data: Uint8Array): void }
        setUrlAccessPolicy(allow: () => boolean): void
        setLocalAccessPolicy(allow: () => boolean): void
      }
    }

    // The resume loads nothing else, from the network or the disk.
    pdfmake.default.setUrlAccessPolicy(() => false)
    pdfmake.default.setLocalAccessPolicy(() => false)

    for (const name of [REGULAR, SEMIBOLD]) {
      // eslint-disable-next-line no-await-in-loop -- two small local files
      pdfmake.default.sharedVirtualfs.writeFileSync(name, await readFile(new URL(name, FONTS)))
    }
  })()

  return fontsReady
}

registerRenderer('pdf', pdfRenderer({ regular: REGULAR, bold: SEMIBOLD }))
registerRenderer('docx', wordRenderer)

/** One resume file as bytes. */
export async function renderResume(ext: ResumeExt): Promise<Uint8Array> {
  const text = (s: string) => new TextEncoder().encode(s.endsWith('\n') ? s : `${s}\n`)

  switch (ext) {
    case 'pdf':
      await loadFonts()
      return (await render(resumeDocument('pdf'), 'pdf')) as Uint8Array
    case 'docx':
      return (await render(resumeDocument('docx'), 'docx')) as Uint8Array
    case 'md':
      // Viewers that don't know front matter print it as a heading above the name.
      return text(
        ((await render(resumeDocument('md'), 'md')) as string).replace(
          /^---\n[\s\S]*?\n---\n+/,
          '',
        ),
      )
    case 'txt':
      return text((await render(resumeDocument('txt'), 'text')) as string)
    case 'json':
      return text(JSON.stringify(jsonResume(), null, 2))
  }
}
