import { defineConfig } from '@pyreon/zero-content'
import { blogCollection } from '@pyreon/zero-content/blog'

// Posts live in src/content/blog/<slug>.md. `date` is the publish date: a post
// dated after the build, or marked `draft: true`, is left out of it entirely.
export default defineConfig({ collections: { blog: blogCollection() } })
