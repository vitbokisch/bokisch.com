# bokisch.com

My personal site, resume and blog. Static pages with a few interactive islands, built with [Pyreon](https://pyreon.dev).

```bash
bun install
bun run dev      # http://localhost:3000
bun run check    # lint, types, tests, build and links
```

- **The resume** is one TypeScript file, [`src/content/work.ts`](src/content/work.ts). The page, the PDF, Word, Markdown, plain text and JSON files are all generated from it during the build.
- **Posts** are markdown in [`src/content/blog`](src/content/blog).
- **How the code is organised**, and the rules it follows, are in [AGENTS.md](AGENTS.md).

A push to `main` deploys to GitHub Pages.

Funnel Display and Funnel Sans are used under the [SIL Open Font License](src/assets/fonts/OFL.txt).
