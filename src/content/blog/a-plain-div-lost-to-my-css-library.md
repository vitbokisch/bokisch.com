---
title: A plain div lost to my CSS library
description: In August 2026 my benchmark said that a styled component mounts faster than a bare div. I explained it away. In December I counted how often anything rendered.
date: 2026-12-22T21:00:00Z
tags: [Vitus Labs, Performance, Testing]
cover: /og/a-plain-div-lost-to-my-css-library.png
coverAlt: A plain div lost to my CSS library
---

In August 2026 my benchmark reported that mounting a component styled with my CSS library was faster than mounting a plain `div`.

| Mount, in the browser suite | Operations per second |
| --------------------------- | --------------------- |
| Emotion                     | 58,116                |
| My library, styler          | 57,648                |
| A plain `div`               | 54,148                |

A styled component is a `div` with extra work in front of it. It can’t win that race.

I saw it at the time. I wrote that React’s own work dominates the measurement and that the rest is noise, so the honest reading is a tie. It sounded careful, and I published it.

## Counting instead of explaining

Months later I did what I should have done first. I put a counter in the component and ran the benchmark a hundred times.

The component had been called zero times.

The benchmark mounted a tree and removed it again, like this:

```tsx
const root = createRoot(container)

root.render(<Card />)
root.unmount()
```

In modern React, `render` doesn’t render. It schedules a render for a moment later. The next line unmounts the root, so when that moment comes there is nothing left to do. All three rows measured how fast React throws away a plan, and that takes the same time whatever the plan was.

The fix is one function:

```tsx
flushSync(() => root.render(<Card />))
```

With it, the counter said 100, and the order made sense: the plain `div` first, my library behind it, then styled-components, then Emotion. I ran that in a simulated browser on a busy laptop, so I trust the order and not the numbers.

## It had cost me already

The rows had been empty since May. During that time I changed the library twice because of them. Once, I repaired a slowdown that this benchmark couldn’t have seen.

There was a safety net, too. A check in CI was meant to fail when a result got worse. It searched the report with a pattern that matched none of its lines, so it compared nothing with nothing and passed every time.

And the knowledge was in the same repository. The notes for another package’s benchmark said that `flushSync` is mandatory. It was my own repository, and I hadn’t carried the lesson from one folder to the next.

## What I took from it

- **Count the work.** A benchmark should fail if the thing it measures didn’t happen. One assertion is enough.
- **Keep one row that has to lose.** The plain `div` was there for exactly this. It raised the alarm, and I talked it down.
- **Be suspicious of a tie.** When different code takes the same time, it may be because none of it ran.

This result wasn’t bad for my library. It was only odd, and an odd result is easy to explain away.
