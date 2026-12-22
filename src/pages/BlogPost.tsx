import { For, h, Show } from '@pyreon/core'
import type { BlogPost, BlogPostView } from '@pyreon/zero-content/blog'

import { toPostLink } from '~/blog'
import { PostTools } from '~/islands'
import { usePostHead } from '~/shell/head'
import { layout, space } from '~/theme/tokens'
import { el } from '~/ui/bases'
import { Band, Copy, Heading, Row, Stack, TextLink } from '~/ui/kit'
import { PostRows, showDate } from '~/ui/Posts'
import { Prose } from '~/ui/Prose'

const Measure = el
  .config({ name: 'Measure' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme(() => ({
    width: '100%',
    maxWidth: layout.prose,
    extendCss: `display: flex; flex-direction: column; gap: ${space[7]}px;`,
  }))

function PostHead(props: { post: BlogPost }) {
  const post = props.post

  return (
    <Stack
      size="g5"
      style="max-width: 900px;"
    >
      <Copy>
        <TextLink href="/blog/">Writing</TextLink>
      </Copy>
      <Heading
        tag="h1"
        size="page"
      >
        {post.title}
      </Heading>
      <Copy
        size="lede"
        state="mist"
      >
        {post.description}
      </Copy>
      <Row size="g4">
        <Copy
          state="fog"
          size="small"
        >
          <time datetime={post.date.toISOString().slice(0, 10)}>
            {showDate(post.date.toISOString().slice(0, 10))}
          </time>
          , {post.readingMinutes} min read
        </Copy>
        <For
          each={post.tags}
          by={(t) => t.slug}
        >
          {(t) => (
            <Copy size="small">
              <TextLink href={`${t.url}/`}>{t.name}</TextLink>
            </Copy>
          )}
        </For>
      </Row>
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
    .map(({ title, href, date }) => ({ title, href, date }))

  return (
    <article>
      <Band size="page">
        <Stack size="g7">
          <PostHead post={post} />
          <Measure>
            <Prose>{h(view.Content, null)}</Prose>
            <PostTools />
            <Show when={() => more.length > 0}>
              <Stack
                tag="nav"
                size="g4"
                aria-labelledby="more"
              >
                <Heading
                  id="more"
                  size="item"
                >
                  More writing
                </Heading>
                <PostRows posts={more} />
              </Stack>
            </Show>
          </Measure>
        </Stack>
      </Band>
    </article>
  )
}
