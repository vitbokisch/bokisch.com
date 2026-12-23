---
title: My benchmark said a styled component was faster than a div
description: That isn’t possible, but I explained it away and published the numbers. In December I finally checked what the benchmark was doing.
date: 2026-12-22T11:00:00Z
tags: [Vitus Labs, Performance, Testing]
cover: /og/a-plain-div-lost-to-my-css-library.png
coverAlt: My benchmark said a styled component was faster than a div
---

In August 2026 my benchmark reported that mounting a component styled with my CSS library was faster than mounting a plain `div`.

| Mount, in the browser suite | Operations per second |
| --------------------------- | --------------------- |
| Emotion                     | 58,116                |
| My library, styler          | 57,648                |
| A plain `div`               | 54,148                |

That can’t be right. A styled component is a `div` plus some extra work.

I noticed it at the time. My explanation was that React’s own work takes most of the time and the rest is noise, so I called it a tie and published it.

## Nothing was rendering

In December I put a counter in the component and ran the benchmark a hundred times. The component was never called.

The benchmark mounted a tree and removed it again, like this:

```tsx
const root = createRoot(container)

root.render(<Card />)
root.unmount()
```

In modern React, `render` doesn’t render. It schedules a render for a moment later. The next line unmounts the root, so when that moment comes there is nothing left to do. All three rows measured how fast React cancels a render, and that takes the same time whatever you were going to render.

The fix is one function:

```tsx
flushSync(() => root.render(<Card />))
```

With it, the counter said 100, and the order made sense: the plain `div` first, my library behind it, then styled-components, then Emotion. I ran that in a simulated browser on a busy laptop, so I trust the order and not the numbers.

## What it had already cost

The rows had been empty since May. During that time I changed the library twice because of them. Once, I repaired a slowdown that this benchmark couldn’t have seen.

There was also a check in CI that was meant to fail when a result got worse. It searched the report with a pattern that didn’t match any of the lines, so it had nothing to compare and always passed.

The annoying part is that I’d already written this down. The notes for another package’s benchmark, in the same repository, say that `flushSync` is mandatory.

## If you write benchmarks

- Make the benchmark fail if the thing it measures didn’t happen. One assertion is enough.
- Keep a row that can’t win, like the plain `div`. If it isn’t the fastest, something is wrong.
- If very different code takes the same time, check that it ran at all.
