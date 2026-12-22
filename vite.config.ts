import { fileURLToPath } from 'node:url'

import pyreon from '@pyreon/vite-plugin'
import content from '@pyreon/zero-content/plugin'
import zero from '@pyreon/zero/server'
import { defineConfig } from 'vite'

import { codeDark, codeLight } from './plugins/code-theme.ts'
import resumeFiles from './plugins/resume-files.ts'
import snippets from './plugins/snippets.ts'
import { profile, SITE } from './src/content/profile.ts'

// Order matters: content() turns markdown into JSX, pyreon() compiles JSX, and
// zero() builds the routes and prerenders them.
export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    snippets(),
    resumeFiles(),
    content({
      highlighter: { themes: { light: codeLight, dark: codeDark } },
      seo: {
        baseUrl: SITE,
        rss: {
          collection: 'blog',
          path: 'blog/rss.xml',
          title: `${profile.name}: writing`,
          description: 'Notes on shipping products and building frameworks.',
          language: 'en',
          content: 'full',
        },
      },
    }),
    pyreon(),
    zero({
      mode: 'ssg',
      adapter: 'static',
      // The pre-paint script: applies a saved or system dark mode before first paint.
      theme: true,
      ssg: { speculationRules: 'prefetch' },
      image: { widths: [420, 640, 1228], formats: ['webp'], quality: 82, placeholder: 'none' },
      font: {
        google: ['Funnel Display:wght@600', 'Funnel Sans:wght@400;500;600', 'Geist Mono:wght@400'],
        subsets: ['latin', 'latin-ext'],
        selfHost: true,
        fallbackAdjust: true,
      },
      favicon: {
        source: 'src/assets/favicon/mark.svg',
        name: profile.name,
        themeColor: '#B9C6C0',
        backgroundColor: '#EEF2EF',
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
