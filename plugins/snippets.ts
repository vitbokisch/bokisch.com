import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { createHighlighter } from 'shiki'
import type { Plugin } from 'vite'

import { codeDark, codeLight } from './code-theme.ts'

const PREFIX = 'virtual:snippet/'

/**
 * `import html from 'virtual:snippet/src/islands/PriceRow.tsx'`: a source file
 * of this site as highlighted HTML. The page shows the file that is running,
 * so the code on display cannot go stale. Import lines are left out.
 */
export default function snippets(): Plugin {
  let root = process.cwd()

  return {
    name: 'site:snippets',

    configResolved(config) {
      root = config.root
    },

    resolveId(id) {
      return id.startsWith(PREFIX) ? `\0${id}.js` : undefined
    },

    async load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) return undefined
      const file = resolve(root, id.slice(PREFIX.length + 1, -'.js'.length))
      this.addWatchFile(file)
      const source = await readFile(file, 'utf8')
      const code = source.slice(source.indexOf('export function')).trim()

      const highlighter = await createHighlighter({ themes: [codeLight, codeDark], langs: ['tsx'] })
      const html = highlighter.codeToHtml(code, {
        lang: 'tsx',
        // `color` for light, `--shiki-dark` for dark, as in the blog's code blocks.
        themes: { light: codeLight.name as string, dark: codeDark.name as string },
      })
      highlighter.dispose()

      return `export default ${JSON.stringify(html)}`
    },
  }
}
