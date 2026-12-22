---
title: This site went from 99 KB of JavaScript to 36
description: I rebuilt my personal site as static pages with a few interactive islands. What changed, what it weighs now, and what still ships.
date: 2026-12-22T12:00:00Z
tags: [Pyreon, Performance]
cover: /og/rebuilding-this-site.png
coverAlt: This site went from 99 KB of JavaScript to 36
---

My old site was a resume that behaved like an app. The server sent finished HTML, then the browser downloaded the router, the styling engine and every component, and ran all of it again so that a few buttons could work.

It was built on Pyreon, the framework I maintain, so I had nobody else to blame. The rebuild uses the same framework in a different mode.

## The numbers

These are the bytes a first visit transfers, gzipped, measured in Chromium at 1440 × 900 on 22 December 2026.

| JavaScript | Before   | After   |
| ---------- | -------- | ------- |
| Home       | 99.2 KB  | 35.9 KB |
| Resume     | 107.7 KB | 34.7 KB |

The old figures come from the live site. The new ones come from the production build, served locally with gzip.

The home page got more interactive in the process. It gained a moving line, a live price table, a button you can restyle, a command menu and copy buttons.

## One line does most of it

Pyreon’s meta-framework, Zero, can render a page to HTML and hydrate only the parts marked as islands. You switch it on in the root layout:

```tsx
export const hydrate = 'islands'
```

After that, nothing outside an island runs in the browser. The router doesn’t ship, because links are ordinary links. The styling engine doesn’t ship either, because every style it would produce is already in the page.

An island is a component behind a dynamic import, with a rule for when to load it:

```tsx
import { island } from '@pyreon/zero'

export const PriceDemo = island(() => import('./PriceDemo'), {
  name: 'PriceDemo',
  hydrate: 'visible',
})
```

`visible` means the price table costs nothing until you scroll to it. The command menu goes further: its code loads the first time someone presses ⌘K.

## What still ships

Of the 35.9 KB, about 28 KB is Pyreon’s own runtime: signals, the DOM renderer and the code that hydrates islands. The islands themselves are small. The line on the home page is 1.1 KB.

So the framework is now most of the bill, which makes it the next place to look for savings.

## The catch

Islands punish one habit. A click handler outside an island does nothing at all, and the page looks perfectly fine while it does nothing. I put every island in one file, [`src/islands/index.ts`](https://github.com/vitbokisch/bokisch.com/blob/main/src/islands/index.ts), so there is a single place to check what runs in the browser.

If you have a content site that hydrates everything, count your interactive parts before you optimise anything else. I had six.
