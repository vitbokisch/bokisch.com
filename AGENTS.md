# AGENTS.md

The personal site, resume and blog of Vít Bokisch: https://bokisch.com. It is built with [Pyreon](https://pyreon.dev), prerendered to static HTML, and deployed to GitHub Pages from `main`.

## Commands

| Task                           | Command                            |
| ------------------------------ | ---------------------------------- |
| Develop                        | `bun run dev`                      |
| Everything CI checks           | `bun run check`                    |
| Build, then serve the build    | `bun run build`, `bun run preview` |
| Fix formatting and lint        | `bun run fix`                      |
| Redraw the share images        | `bun run share-images`             |
| Check links to other sites too | `bun run check:links --external`   |

Use `bun run test` (vitest), never `bun test`.

## Where things live

| Path                                  | What                                                                                   |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| `src/content/`                        | All facts and copy that appear in more than one place: profile, roles, projects, posts |
| `src/resume/`                         | The resume as a `@pyreon/document` tree, and its renderer                              |
| `src/islands/`                        | Everything that runs in the browser                                                    |
| `src/pages/`, `src/ui/`, `src/shell/` | Static pages, the component kit, the page frame                                        |
| `src/theme/tokens.ts`                 | Every colour, size and font                                                            |
| `src/styles/site.css`                 | The page reset and the islands' styles                                                 |
| `src/routes/`                         | Thin route files that point at `src/pages`                                             |
| `plugins/`                            | Vite plugins: resume downloads, code snippets, code colours                            |

## Rules for this site

1. **Pages are static; only islands run.** The root layout exports `hydrate = 'islands'`. An `onClick` or a changing signal outside `src/islands/` does nothing and gives no error. Declare islands in `src/islands/index.ts` with JSON-only props.
2. **Islands use plain class names** from `src/styles/site.css`, never the kit in `src/ui/`. Importing the kit would ship the styling engine to the browser.
3. **Change a role in `src/content/work.ts` only.** The page, five downloads and the JSON-LD all read it. If the PDF grows, a test fails: adjust `PAGE_STARTS` in `src/resume/document.ts` so that no role splits across pages.
4. **Links to pages end in a slash** (`/resume/`). GitHub Pages redirects the other form. `check:links` enforces it.
5. **Images imported with `?optimize`** also need an import in `src/entry-client.ts`, or the files are missing from the build.
6. **A new post** is `src/content/blog/<slug>.md` with `cover: /og/<slug>.png`. Run `bun run share-images` and commit the image.
7. **Colours come from tokens**: `tone(m, 'ink')` in the kit, `var(--c-ink)` in CSS. The amber `lamp` is a fill with dark text on it, never a text colour on a light background.

## Rules for the copy

- First person, plain words, short sentences. No "passionate", "seamless", "cutting-edge" or similar.
- Every number needs a source. Pyreon figures come from [BENCHMARKS.md](https://github.com/pyreon/pyreon/blob/main/BENCHMARKS.md) and keep their caveat (synthetic, self-run, dated). Pyreon is pre-1.0 and its iOS and Android output is experimental; say so.
- The public address is the one in `src/content/profile.ts`. Do not publish any other.

## Pyreon is not React

1. No hooks. State is `signal()`, derived values are `computed()`, side effects are `effect()`, or `onMount(() => { …; return cleanup })` for DOM work.
2. Read a signal by calling it: `count()`. Write with `count.set(v)` or `count.update((n) => n + 1)`.
3. Components run once. A value stays live only where it is read inside JSX, `computed()`, `effect()` or an accessor. Use `<Show when={() => …}>` instead of an early return.
4. Never destructure props. Read `props.name` where you use it.
5. Lists are `<For each={items} by={(i) => i.id}>{(i) => …}</For>`.
6. JSX uses DOM names: `class`, `for`, `datetime`, and `onInput` for per-keystroke updates.
7. `useLoaderData()` returns an accessor: `data().posts`.

The Pyreon MCP server is registered in `.mcp.json`. Run its `validate` tool on components you change, and look an API up with `get_api` instead of guessing.
