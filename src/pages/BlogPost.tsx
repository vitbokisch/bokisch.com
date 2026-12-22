import { For, h, Show } from '@pyreon/core'
import type { BlogPost, BlogPostView } from '@pyreon/zero-content/blog'

import { toPostLink } from '~/blog'
import { PostTools } from '~/islands'
import { PostCards, showDate } from '~/sections/Posts'
import { usePostHead } from '~/shell/head'
import { Backdrop, Cluster, Copy, el, Heading, Prose, Section, Stack, TextLink, Wrap } from '~/ui'

/** The reading column, centred. */
const Column = el.config({ name: 'Column' }).theme((t) => ({
  width: '100%',
  maxWidth: t.layout.prose,
  marginLeft: 'auto',
  marginRight: 'auto',
}))

function PostHead(props: { post: BlogPost }) {
  const post = props.post
  const date = post.date.toISOString().slice(0, 10)
  const updated = post.updated?.toISOString().slice(0, 10)

  return (
    <Stack gap="l">
      <Cluster gap="m">
        <TextLink href="/blog/">Writing</TextLink>
        <Copy
          tag="span"
          size="small"
          state="fog"
        >
          <time datetime={date}>{showDate(date)}</time>
          {updated ? (
            <>
              , rewritten <time datetime={updated}>{showDate(updated)}</time>
            </>
          ) : null}
          , {post.readingMinutes} min read
        </Copy>
      </Cluster>
      <Heading
        tag="h1"
        size="section"
      >
        {post.title}
      </Heading>
      <Copy
        size="lede"
        state="mist"
      >
        {post.description}
      </Copy>
    </Stack>
  )
}

export function BlogPostPage(view: BlogPostView) {
  const post = view.post
  usePostHead(post.url, post.title)
  const more = [view.next, view.previous, ...view.related]
    .filter((p) => p !== undefined)
    .filter((p, i, all) => all.findIndex((o) => o.slug === p.slug) === i)
    .slice(0, 3)
    .map(toPostLink)

  return (
    <article>
      <Section size="page">
        <Backdrop />
        <Wrap>
          <Stack gap="huge">
            <Column>
              <Stack gap="xxl">
                <PostHead post={post} />
                <Prose>{h(view.Content, null)}</Prose>
                <PostTools />
                <Cluster
                  tag="nav"
                  aria-label="Topics"
                  gap="m"
                >
                  <For
                    each={post.tags}
                    by={(t) => t.slug}
                  >
                    {(t) => <TextLink href={`${t.url}/`}>{t.name}</TextLink>}
                  </For>
                </Cluster>
              </Stack>
            </Column>
            <Show when={() => more.length > 0}>
              <Stack
                tag="nav"
                gap="l"
                aria-labelledby="more"
              >
                <Heading
                  id="more"
                  size="title"
                >
                  More writing
                </Heading>
                <PostCards
                  posts={more}
                  reveal
                />
              </Stack>
            </Show>
          </Stack>
        </Wrap>
      </Section>
    </article>
  )
}
