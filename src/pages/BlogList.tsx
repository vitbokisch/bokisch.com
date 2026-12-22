import { For, Show } from '@pyreon/core'
import type { BlogListView } from '@pyreon/zero-content/blog'

import { toPostLink } from '~/blog'
import { profile } from '~/content/profile'
import { elsewhere } from '~/content/projects'
import { PostCards, PostRows } from '~/sections/Posts'
import { usePageHead } from '~/shell/head'
import { Backdrop, Cluster, Copy, Heading, Quiet, Section, Stack, TextLink, Wrap } from '~/ui'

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
    <Section size="page">
      <Backdrop variant="sweep" />
      <Wrap>
        <Stack gap="huge">
          <Stack gap="l">
            <Heading
              tag="h1"
              size="page"
            >
              {tag ? (
                <>
                  Posts about <Quiet>{tag.name}</Quiet>
                </>
              ) : (
                <>
                  Writing, <br />
                  <Quiet>with the numbers</Quiet>
                </>
              )}
            </Heading>
            <Copy
              size="lede"
              state="mist"
            >
              {tag ? (
                <TextLink href="/blog/">Back to all posts</TextLink>
              ) : (
                'Notes on shipping products and building frameworks. I write when I have something to show.'
              )}
            </Copy>
            <Show when={() => !tag && view.tags.length > 0}>
              <Cluster
                tag="nav"
                aria-label="Topics"
                gap="m"
              >
                <For
                  each={view.tags}
                  by={(t) => t.slug}
                >
                  {(t) => <TextLink href={`${t.url}/`}>{t.name}</TextLink>}
                </For>
              </Cluster>
            </Show>
          </Stack>
          <PostCards
            posts={posts}
            level="h2"
          />
          <Show when={() => view.pageCount > 1}>
            <Cluster
              tag="nav"
              aria-label="Pages"
              gap="l"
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
            </Cluster>
          </Show>
          <Show when={() => !tag && view.page === 1}>
            <Stack gap="l">
              <Heading size="title">From the Pyreon blog</Heading>
              <PostRows posts={elsewhere} />
            </Stack>
          </Show>
        </Stack>
      </Wrap>
    </Section>
  )
}
