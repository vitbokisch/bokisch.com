---
title: My 5 KB CSS engine weighs 7 KB now
description: I wrote a small CSS-in-JS engine for React 19 and named its size in the headline. Then I kept fixing it. Where each kilobyte went.
date: 2026-06-09T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Vitus Labs, Performance]
cover: /og/my-5-kb-css-engine-weighs-7.png
coverAlt: My 5 KB CSS engine weighs 7 KB now
---

In June 2026 I published a post called “Why I wrote a 5 KB CSS-in-JS engine”. The engine is called styler, and it weighs 7 KB now. No single change did that, and I didn’t notice until I measured.

## Why I wrote it

My React libraries let you choose what turns styles into CSS, for example Emotion or styled-components. When React 19 came out, it could do part of that job itself. You give it a `<style>` tag with a name, and it puts the tag in the head, skips duplicates and waits for it before showing the page. It works with pages that the server sends in pieces, too.

Existing engines had solved those problems years earlier, each in its own way. I wanted one that leaves them to React and keeps the same `styled` interface. The first version was about 3 KB.

## Where the weight came from

I went back and measured every published version the same way, compressed and without React:

| Version | Date        | Size   |
| ------- | ----------- | ------ |
| 2.0.0   | 30 April    | 4.4 KB |
| 2.7.0   | 4 June      | 5.2 KB |
| 2.8.0   | 6 October   | 6.0 KB |
| 2.9.0   | 4 November  | 6.7 KB |
| 2.10.1  | 22 December | 7.0 KB |

Almost all of it is correctness:

- Animations now arrive with the server’s HTML, and global styles disappear when their component does. That was the biggest step, about 0.8 KB.
- All SVG attributes and event handlers pass through, and `@import` works. About 0.5 KB.
- Another 0.5 KB went into caches for speed, and then into repairing something the caches had made slower.
- A quarter of a kilobyte makes quotes and `url()` work inside styles.

I’d make each of those changes again. Small libraries are often small because they haven’t met their users yet.

## What I got wrong

The growth isn’t the problem. What I said about it is.

**The number in the README was old.** It said 4.82 KB when the code was already at 5.7. I had typed it by hand.

**The alarm watched the wrong thing.** A check in CI limits the size, but it measured the file before compression. Whenever a change went over the limit, I raised the limit, and that took one line and no thought.

**No change ever made it smaller.** I looked through the history for one that saved more than a couple of bytes, and there isn’t any.

## Is it still small?

Compared with what it replaces, yes. Measured the same way, Emotion is 11.7 KB and styled-components 13.5. If size is all you want, goober does the core of the job in 1.3 KB.

In June I wrote that styler was less than half the size of either. That’s no longer true, so I don’t say it any more.

A number in a headline is a promise about the future, and I’d only measured the past.
