// Fills the collection registry that the blog reads while pages are prerendered.
import 'virtual:zero-content/collections'
import { type BlogPost, defineBlog } from '@pyreon/zero-content/blog'

import { profile, SITE } from '~/content/profile'
import { BlogList } from '~/pages/BlogList'
import { BlogPostPage } from '~/pages/BlogPost'
import { NotFound } from '~/pages/NotFound'
import type { PostLink } from '~/sections/Posts'

/** /blog, from the markdown in src/content/blog. The route files each point at one page of it. */
export const blog = defineBlog({
  siteUrl: SITE,
  title: 'Writing',
  description:
    'Mostly about things that broke and how I fixed them, and sometimes about working in teams.',
  feedPath: '/blog/rss.xml',
  language: 'en',
  locale: 'en-GB',
  authors: { vit: { name: profile.name, url: SITE } },
  defaultAuthor: 'vit',
  pageSize: 12,
  coverSize: { width: 1200, height: 630 },
  views: { index: BlogList, tag: BlogList, post: BlogPostPage },
  notFound: NotFound,
})

/** Posts show no date. The one in the frontmatter only puts them in order. */
export const toPostLink = (p: BlogPost): PostLink => ({
  title: p.title,
  href: `${p.url}/`,
  label: p.tags[0]?.name ?? 'Notes',
  description: p.description,
})
