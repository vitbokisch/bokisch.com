import { fileURLToPath } from 'node:url'

import pyreon from '@pyreon/vite-plugin'
import content from '@pyreon/zero-content/plugin'
import zero from '@pyreon/zero/server'
import { defineConfig } from 'vite'

import { codeDark, codeLight } from './plugins/code-theme.ts'
import designSystem from './plugins/design-system.ts'
import resumeFiles from './plugins/resume-files.ts'
import snippets from './plugins/snippets.ts'
import { profile, SITE } from './src/content/profile.ts'

/** Plugins for the site's own pages. Atlas runs this config too, and its workbench has no posts or resume. */
const pages = () => [
  snippets(),
  resumeFiles(),
  designSystem(),
  content({
    highlighter: { themes: { light: codeLight, dark: codeDark } },
    seo: {
      baseUrl: SITE,
      rss: {
        collection: 'blog',
        path: 'blog/rss.xml',
        title: `${profile.name}: writing`,
        description: 'Mostly about things that broke and how I fixed them.',
        language: 'en',
        content: 'full',
      },
    },
  }),
]

// Order matters: content() turns markdown into JSX, pyreon() compiles JSX, and
// zero() builds the routes and prerenders them.
export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    ...(process.env.ATLAS ? [] : pages()),
    pyreon(),
    zero({
      mode: 'ssg',
      adapter: 'static',
      // The pre-paint script: applies a saved or system dark mode before first paint.
      theme: true,
      ssg: { speculationRules: 'prefetch' },
      image: { widths: [420, 720, 1228], formats: ['webp'], quality: 82, placeholder: 'none' },
      font: {
        google: ['Instrument Sans:wght@400;500;600', 'JetBrains Mono:wght@400'],
        subsets: ['latin', 'latin-ext'],
        selfHost: true,
        fallbackAdjust: true,
      },
      favicon: {
        source: 'src/assets/favicon/mark.svg',
        name: profile.name,
        themeColor: '#0C0D0F',
        backgroundColor: '#0C0D0F',
      },
      seo: {
        // GitHub Pages serves directories, so every listed URL ends in a slash.
        sitemap: { origin: SITE, useSsgPaths: true, trailingSlash: 'always' },
        robots: { rules: [{ userAgent: '*', allow: ['/'] }], sitemap: `${SITE}/sitemap.xml` },
      },
      ai: {
        name: profile.name,
        description: profile.description,
        origin: SITE,
        contactEmail: profile.email,
      },
    }),
  ],
})
