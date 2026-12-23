# AGENTS.md

The personal site, resume and blog of Vít Bokisch: https://bokisch.com. It is built with [Pyreon](https://pyreon.dev), prerendered to static HTML, and deployed to GitHub Pages from `main`.

## Commands

| Task                           | Command                            |
| ------------------------------ | ---------------------------------- |
| Develop                        | `bun run dev`                      |
| Everything CI checks           | `bun run check`                    |
| Build, then serve the build    | `bun run build`, `bun run preview` |
| Fix formatting and lint        | `bun run fix`                      |
| Browse the design system       | `bun run atlas`                    |
| Check every story              | `bun run atlas:check`              |
| Redraw the share images        | `bun run share-images`             |
| Redraw the year's arch         | `bun run year-arch`                |
| Check links to other sites too | `bun run check:links --external`   |

Use `bun run test` (vitest), never `bun test`.

## Where things live

| Path                       | What                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `src/content/`             | All facts and copy that appear in more than one place: profile, roles, projects, posts |
| `src/resume/`              | The resume as a `@pyreon/document` tree, with its own PDF and Word renderers           |
| `src/islands/`             | Everything that runs in the browser                                                    |
| `src/ui/`                  | The design system: rocketstyle components, each with a story in Atlas                  |
| `src/theme/`               | `tokens.ts` has the raw colours, `theme.ts` the unistyle theme that components read    |
| `src/sections/`            | Blocks that pages share: the two project exhibits, post cards and covers, the timeline |
| `src/pages/`, `src/shell/` | Static pages, and the frame around them                                                |
| `src/styles/site.css`      | The page reset and the islands' styles                                                 |
| `src/routes/`              | Thin route files that point at `src/pages`                                             |
| `plugins/`                 | Vite plugins: resume downloads, code snippets, code colours, the design system in dev  |

## The design system

Every component in `src/ui/` is a rocketstyle chain on `el` or `txt` from `src/ui/base.ts`. The axes mean the same everywhere:

| Axis       | Question it answers                                                  |
| ---------- | -------------------------------------------------------------------- |
| `size`     | How big is it?                                                       |
| `variant`  | What shape does it take?                                             |
| `state`    | How much does it stand out?                                          |
| `tone`     | Which project's colour does it wear? Only `ember`, for Pyreon's bar. |
| `multiple` | Which modifiers does it add? Several can apply: `['flush', 'clip']`  |

- Need a new look? Add a value to an axis. Do not pass `style`, and do not write CSS in a page.
- Values come from the theme: `t.color.*`, `t.effect.*`, `t.spacing.*`, `t.text.*`. A number is fine where it is used once, a hex colour is not.
- `extendCss` is for selectors and at-rules only.
- Export new components from `src/ui/index.ts`. Atlas finds them by itself; give each one a group in `atlas.config.ts`. If one renders nothing without content, add a scenario to `atlas.config.ts`.
- `bun run build` also builds Atlas into the site at `/design-system/` (`scripts/build-atlas.ts`), and the footer links to it. The dev server serves the last build there.
- The arch on the open source page is my year on GitHub. `bun run year-arch` draws `src/assets/images/year.svg` from `github.weeks` in `src/content/projects.ts`, and `YearArch` uses it as a mask over the theme's `engraving` gradient.
- `src/ui/island-css.ts` writes the Button's theme as `.btn` classes for islands. Change `buttonTheme` in `button.tsx` and both follow.

## Rules for this site

1. **Pages are static; only islands run.** The root layout exports `hydrate = 'islands'`. An `onClick` or a changing signal outside `src/islands/` does nothing and gives no error. Declare islands in `src/islands/index.ts` with JSON-only props.
2. **Islands use plain class names** from `src/styles/site.css`, never the kit in `src/ui/`. Importing the kit would ship the styling engine to the browser.
3. **Change a role in `src/content/work.ts` only.** The page, five downloads and the JSON-LD all read it. `brief` is the text for the one-page downloads, `points` for the page and the JSON. A role without a `brief` is only named in the downloads. The PDF must stay on one page, and a test checks it: shorten a `brief` before you touch the layout in `src/resume/document.ts`.
4. **Links to pages end in a slash** (`/resume/`). GitHub Pages redirects the other form. `check:links` enforces it.
5. **Images imported with `?optimize`** also need an import in `src/entry-client.ts`, or the files are missing from the build.
6. **A new post** is `src/content/blog/<slug>.md` with `cover: /og/<slug>.png`. Run `bun run share-images` and commit the image. `date` only sets the order, since the site shows no dates, so give a month in the text its year. Draw its card in `src/sections/CoverArt.tsx`, or it gets the site's mark. `draft: true` keeps a post out of the build.
7. **Colours come from tokens**: `t.color.ink` in the kit, `var(--c-ink)` in `site.css`. The site is platinum: cool greys, and copper for small details. `accent` is copper for text, `spark` the brighter one for lines, dots and bars, and `accentFill` the main button of a screen. Pyreon's `ember` and Vitus Labs' `lime` belong to those projects: use them only inside an `Exhibit`. A test checks the contrast in both themes.
8. **Motion is CSS**, in `site.css`: `data-enter` plays once on arrival, `data-reveal` and `data-reveal-each` follow the scroll. Use `data-reveal` only below the first screen. Page changes are view transitions, and a name (`view-transition-name`) may appear once per page. `index.html` turns them on, because from a stylesheet the browser sometimes reads the rule too late and skips the animation. After one, `html` has `data-moved`, and the page's own entrance does not play. An ancestor with `overflow: hidden` stops it, so use `clip`.

## Rules for the copy

- First person, plain words. Write it the way you would tell a colleague. No "passionate", "seamless", "cutting-edge" or similar.
- Avoid what makes text sound generated: a quotable last line in every section, very short sentences stacked for effect, "it isn't X, it's Y", bold slogans in front of list items, and titles like "The linter that said nothing". Say what happened, and stop.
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
