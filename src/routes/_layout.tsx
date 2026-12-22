import '~/theme/ui-init'
import { useHead } from '@pyreon/head'
import { RouterView } from '@pyreon/router'
import { PyreonUI } from '@pyreon/ui-core'
import { resolvedTheme } from '@pyreon/zero/theme'

import { Shell } from '~/shell/Shell'
import { color, siteTheme } from '~/theme/tokens'

/**
 * Every page is static HTML. The browser hydrates the islands
 * (src/islands/index.ts) and nothing else, so no router or styling code ships.
 */
export const hydrate = 'islands'

export function layout() {
  useHead({
    meta: [
      { name: 'theme-color', content: color.bg.light, media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: color.bg.dark, media: '(prefers-color-scheme: dark)' },
    ],
    link: [
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'Vít Bokisch: writing',
        href: '/blog/rss.xml',
      },
    ],
  })

  return (
    <PyreonUI
      theme={siteTheme}
      mode={() => resolvedTheme()}
    >
      <Shell>
        <RouterView />
      </Shell>
    </PyreonUI>
  )
}
