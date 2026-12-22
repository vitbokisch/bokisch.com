import { readFile } from 'node:fs/promises'
import * as nodeModule from 'node:module'

import { render } from '@pyreon/document'

import { resumeDocument } from './document.ts'
import { jsonResume, type ResumeExt } from './files.ts'

// @pyreon/document 0.59.0 imports 'pdfmake/build/vfs_fonts' without the '.js'.
// Bun finds the file, Node does not, and the PDF renderer then reports pdfmake
// as missing. Delete this hook once a release imports the full path.
if (!process.versions['bun']) {
  nodeModule.registerHooks({
    resolve: (specifier, context, next) =>
      next(specifier === 'pdfmake/build/vfs_fonts' ? `${specifier}.js` : specifier, context),
  })
}

const FONTS = new URL('../assets/fonts/', import.meta.url)
const REGULAR = 'InstrumentSans-Regular.ttf'
const SEMIBOLD = 'InstrumentSans-SemiBold.ttf'

let fontsReady: Promise<void> | undefined

/**
 * Put the site's typeface into pdfmake's in-memory file system. The PDF
 * renderer always sets text in the family called "Roboto", so `render` below
 * points that name at these files.
 */
function loadFonts(): Promise<void> {
  fontsReady ??= (async () => {
    const pdfmake = (await import('pdfmake')) as unknown as {
      default: { sharedVirtualfs: { writeFileSync(name: string, data: Uint8Array): void } }
    }

    for (const name of [REGULAR, SEMIBOLD]) {
      // eslint-disable-next-line no-await-in-loop -- two small local files
      pdfmake.default.sharedVirtualfs.writeFileSync(name, await readFile(new URL(name, FONTS)))
    }
  })()

  return fontsReady
}

/** One resume file as bytes. */
export async function renderResume(ext: ResumeExt): Promise<Uint8Array> {
  const text = (s: string) => new TextEncoder().encode(s.endsWith('\n') ? s : `${s}\n`)

  switch (ext) {
    case 'pdf': {
      await loadFonts()
      const face = { normal: REGULAR, bold: SEMIBOLD, italics: REGULAR, bolditalics: SEMIBOLD }
      return (await render(resumeDocument('print'), 'pdf', {
        fonts: { Roboto: face },
      })) as Uint8Array
    }
    case 'docx':
      return (await render(resumeDocument('flow'), 'docx')) as Uint8Array
    case 'md':
      return text((await render(resumeDocument('flow'), 'md')) as string)
    case 'txt':
      return text((await render(resumeDocument('flow'), 'text')) as string)
    case 'json':
      return text(JSON.stringify(jsonResume(), null, 2))
  }
}
