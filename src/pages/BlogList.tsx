import { For, Show } from '@pyreon/core'
import type { BlogListView } from '@pyreon/zero-content/blog'

import { toPostLink } from '~/blog'
import { profile } from '~/content/profile'
import { elsewhere } from '~/content/projects'
import { usePageHead } from '~/shell/head'
import { Band, Copy, Heading, Row, Stack, TextLink } from '~/ui/kit'
import { PostRows } from '~/ui/Posts'

/** /blog, its further pages, and one tag's posts. */
export function BlogList(view: BlogListView) {
  const tag = view.tag
  const posts = view.posts.map(toPostLink)
  const page = (n: number) => `${view.href(n)}/`
  const name = tag ? `Posts about ${tag.name}` : 'Writing'

  // Replaces the blog module's own tags, which leave out the trailing slash and the share image.
  usePageHead({
    path: view.href(view.page),
    title: `${name}${view.page > 1 ? `, page ${view.page}` : ''}: ${profile.name}`,
    description: tag ? `What I’ve written about ${tag.name}.` : view.config.description,
  })

  return (
    <Band size="page">
      <Stack size="g8">
        <Stack size="g5">
          <Heading
            tag="h1"
            size="page"
          >
            {name}
          </Heading>
          <Copy
            size="lede"
            state="mist"
          >
            {tag ? (
              <TextLink href="/blog/">Back to all posts</TextLink>
            ) : (
              'Notes on shipping products and building frameworks. I write when I have something to show, usually with the numbers.'
            )}
          </Copy>
          <Show when={() => !tag && view.tags.length > 0}>
            <Row
              tag="nav"
              aria-label="Topics"
              size="g4"
            >
              <For
                each={view.tags}
                by={(t) => t.slug}
              >
                {(t) => <TextLink href={`${t.url}/`}>{t.name}</TextLink>}
              </For>
            </Row>
          </Show>
        </Stack>
        <PostRows
          posts={posts}
          level="h2"
        />
        <Show when={() => view.pageCount > 1}>
          <Row
            tag="nav"
            aria-label="Pages"
            size="g5"
          >
            {view.page > 1 ? <TextLink href={page(view.page - 1)}>Newer posts</TextLink> : null}
            <Copy
              tag="span"
              state="fog"
            >
              Page {view.page} of {view.pageCount}
            </Copy>
            {view.page < view.pageCount ? (
              <TextLink href={page(view.page + 1)}>Older posts</TextLink>
            ) : null}
          </Row>
        </Show>
        <Show when={() => !tag && view.page === 1}>
          <Stack size="g4">
            <Heading size="item">From the Pyreon blog</Heading>
            <PostRows posts={elsewhere} />
          </Stack>
        </Show>
      </Stack>
    </Band>
  )
}
