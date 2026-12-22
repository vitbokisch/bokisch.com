import { useHead } from '@pyreon/head'

import { profile, SITE, socials } from '~/content/profile'

export const OG_IMAGE = `${SITE}/og.png`

interface PageHead {
  path: string
  title: string
  description: string
  jsonLd?: Record<string, unknown>
  noindex?: boolean
}

/** GitHub Pages serves directories, so every canonical URL ends in a slash. */
const urlOf = (path: string) => `${SITE}${path === '/' ? '/' : `${path}/`}`

/** Title, description, canonical, Open Graph and Twitter tags of a page. */
export function usePageHead(page: PageHead) {
  const url = urlOf(page.path)

  useHead({
    title: page.title,
    meta: [
      { name: 'description', content: page.description },
      { property: 'og:type', content: page.path === '/resume' ? 'profile' : 'website' },
      { property: 'og:site_name', content: profile.name },
      ...(page.noindex ? [] : [{ property: 'og:url', content: url }]),
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${profile.name}. ${profile.role}.` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: OG_IMAGE },
      ...(page.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    link: page.noindex ? [] : [{ rel: 'canonical', href: url }],
    ...(page.jsonLd ? { jsonLd: { '@context': 'https://schema.org', ...page.jsonLd } } : {}),
  })
}

/**
 * For a blog post. The blog module writes its head tags, but its addresses
 * leave out the trailing slash; a component further in wins, so this corrects them.
 */
export function usePostHead(path: string, title: string) {
  const url = urlOf(path)
  useHead({
    title: `${title}: ${profile.name}`,
    meta: [
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: profile.name },
    ],
    link: [{ rel: 'canonical', href: url }],
  })
}

export const personJsonLd = {
  '@type': 'Person',
  name: profile.name,
  url: SITE,
  jobTitle: 'Product Engineer',
  description: profile.description,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Prague', addressCountry: 'CZ' },
  sameAs: [...socials.map((s) => s.href), 'https://pyreon.dev', 'https://vitus-labs.com'],
}
