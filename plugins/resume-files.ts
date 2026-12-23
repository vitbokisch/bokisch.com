import type { Plugin } from 'vite'

import { RESUME_BASE, resumeFiles, VCARD_PATH, vcard } from '../src/resume/files.ts'
import { renderResume } from '../src/resume/render.ts'

interface StaticFile {
  path: string
  type: string
  body: () => Promise<Uint8Array | string>
}

const files: readonly StaticFile[] = [
  ...resumeFiles.map((f) => ({
    path: `${RESUME_BASE}.${f.ext}`,
    type: f.type,
    body: () => renderResume(f.ext),
  })),
  { path: VCARD_PATH, type: 'text/vcard; charset=utf-8', body: async () => vcard() },
]

/**
 * The resume downloads and the contact card. Rendered on request by the dev
 * server, and once into the output by a build, so the files cannot drift from
 * the page: both read `src/content`.
 */
export default function resumeFilesPlugin(): Plugin {
  let isServerBuild = false

  return {
    name: 'site:resume-files',

    configResolved(config) {
      isServerBuild = Boolean(config.build.ssr)
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files.find((f) => f.path === req.url?.split('?')[0])
        if (!file) return next()
        file.body().then(
          (body) => {
            res.setHeader('Content-Type', file.type)
            res.end(body)
          },
          (error: unknown) => next(error),
        )
      })
    },

    async generateBundle() {
      if (isServerBuild) return
      const bodies = await Promise.all(files.map((f) => f.body()))
      files.forEach((f, i) => {
        this.emitFile({
          type: 'asset',
          fileName: f.path.slice(1),
          source: bodies[i] as Uint8Array | string,
        })
      })
    },
  }
}
