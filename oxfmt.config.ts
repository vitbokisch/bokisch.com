import { readableStrict } from '@pyreon/lint/oxfmt'

// Formatting: Pyreon's house style, sorted imports, one JSX attribute per line
// when a tag wraps. Blank lines between statements are @pyreon/lint's job
// (`bun run fix`); the formatter keeps them.
export default {
  ...readableStrict,
  // The first site's service worker, which removes itself. It must stay byte-identical.
  ignorePatterns: ['public/**'],
}
