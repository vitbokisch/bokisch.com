import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

import type { Plugin } from 'vite'

const BASE = '/design-system/'
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.ttf': 'font/ttf',
}

/**
 * The footer links to the design system, which only a build writes. In
 * development this serves the last build, so the link works there too.
 */
export default function designSystem(): Plugin {
  return {
    name: 'site:design-system',
    // Before Zero, whose router would answer these paths with the 404 page.
    enforce: 'pre',

    configureServer(server) {
      const dist = join(server.config.root, 'dist')

      server.middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url ?? '/', 'http://localhost')
        if (!pathname.startsWith(BASE)) return next()

        const path = join(dist, pathname)
        const file =
          existsSync(path) && statSync(path).isDirectory() ? join(path, 'index.html') : path
        if (!existsSync(file)) {
          res.statusCode = 404
          return res.end('Run `bun run build` first, or `bun run atlas` for the live workbench.')
        }
        res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream')
        createReadStream(file).pipe(res)
      })
    },
  }
}
