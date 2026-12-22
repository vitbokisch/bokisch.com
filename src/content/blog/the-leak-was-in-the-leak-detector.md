---
title: The leak was in the leak detector
description: A nightly job said Pyreon leaked memory, and bisecting blamed a commit that was right. It happened twice in five weeks, for two different reasons.
date: 2026-12-22T17:00:00Z
tags: [Pyreon, Performance, Testing]
cover: /og/the-leak-was-in-the-leak-detector.png
coverAlt: The leak was in the leak detector
---

Every night a job looks for memory leaks in Pyreon. It opens a test app in Chromium, repeats one action 15 times, forces garbage collection between rounds and fits a line through the heap sizes. If the heap grows by more than 50,000 bytes a round, the job fails.

In May 2026 all 43 of its scenarios [came back flat](https://github.com/pyreon/pyreon/pull/772). On 16 October five of them went red, and they stayed red for twelve days.

## The obvious suspect

The day before, a change made unmounting faster. When a whole list leaves the page, Pyreon used to remove every row from its parent first, about 9,000 removals for a table of 1,000 rows and 6 columns. The parent was leaving anyway, so the change let the rows go with it. Unmounting that table went [from 2.83 ms to 1.36 ms](https://github.com/pyreon/pyreon/pull/3902).

Bisecting pointed straight at it, and the story made sense: we stopped removing things, and now things stay in memory.

The change was correct. Once nothing points at the parent, the browser frees the parent and its rows together.

Something was pointing at it.

## The line that held on

Each scenario ends by waiting until the page is ready, for example:

```ts
await page.waitForSelector('[data-testid="forms-stress-ready"]')
```

In Playwright that call returns a handle to the element. While the handle exists, the browser can’t free the element, and nobody was disposing of the handles because nobody knew they were there.

TypeScript could have said so. The scenarios were written against a small interface where `waitForSelector` returns nothing, and the real page was forced into it:

```ts
await fn(page as unknown as Parameters<typeof fn>[0])
```

So the detector had been leaking one element per round from the start. Before October that element’s parent was an empty shell, too small to notice. After the change, the parent still had its rows, and each handle kept a whole list alive.

[The fix](https://github.com/pyreon/pyreon/pull/4040) replaced the cast with a real adapter that waits through a locator, which creates no handle:

```ts
waitForSelector: (selector) =>
  page.locator(selector).first().waitFor({ state: 'attached' }),
```

## The second false alarm

In November the job went red again, for six nights, on one scenario that grew by 93,675 bytes a round.

The raw samples told a different story. These are the changes between the 15 measurements on one of those nights, in bytes:

```text
14216  15648  -96  -2128  680  160  208  917636  -720  300  312  -432  13916  12228
```

That isn’t growth. It is one step. Two hash tables that Pyreon keeps in development mode had filled up and doubled, once each.

A line fitted through a single step still has a slope. With 15 samples and the step in the middle, the slope is a tenth of the step, which is why 917 KB of one-time growth was reported as 92 KB every round.

Raising the threshold would have turned the job green and let real leaks of that size through. [The job now keeps going instead](https://github.com/pyreon/pyreon/pull/4590): when a scenario crosses the line, it runs more rounds and fails only if the heap is still growing.

## What I check first now

- **What does the test itself hold on to?** If a leak bisects to a commit that only changes when elements are detached, I look at the test’s own references before the framework’s.
- **What do the raw numbers look like?** A slope hides the difference between a leak and a step. Fourteen numbers don’t.
- **Is there a cast between the test and the tool?** `as unknown as` is where the type checker was told to stop helping.
