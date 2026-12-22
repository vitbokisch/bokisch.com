---
title: 44 times faster, then 25, then 11
description: One optimization, three measurements, and a number that shrank each time. The last surprise was that the test guarding it had been timing crashes.
date: 2026-12-22T14:00:00Z
tags: [Pyreon, Performance, Testing]
cover: /og/44-times-faster-then-11.png
coverAlt: 44 times faster, then 25, then 11
---

A button in a design system is rarely just a button. In Pyreon’s it passes through five layers: styles, default attributes, an element, a wrapper, and the styled tag. Most buttons on a page never change, so I taught the compiler to run those layers once during the build and leave only the finished HTML.

On the day I merged it, my test said it was 44 times faster.

| When       | Normal               | Prepared by the compiler | Ratio |
| ---------- | -------------------- | ------------------------ | ----- |
| April 2026 | 8.8 ms for 200       | 0.2 ms                   | 44×   |
| 18 May     | about 5.1 ms for 200 | 0.2 ms                   | 25×   |
| 28 May     | about 8.6 ms for 150 | about 0.8 ms             | 11×   |

I didn’t make it slower. Each time, I measured something more honest.

## From 44 to 25: the slow side got faster

To find out why a normal button was so slow, I had looked inside. It worked out its styles 22 times, even when the answer was already in a cache. I fixed that within two hours of merging the 44.

So the best thing about the optimization was what it showed me about the code it replaced. Everyone got that improvement, including people who never turn the new option on. It also cut my nice number almost in half.

## From 25 to 11: a more realistic button

The first test used the simplest button possible, after a few warm-up rounds. The next one had an element inside and no warm-up, which is closer to what a page does when it loads.

## How precise was 44?

Not at all. The browser’s clock moves in steps of a tenth of a millisecond, and the fast side took two steps. One step more or less would have made it 88 or 29. I had divided a number by the smallest thing my clock could see.

## Then it said 168

This week I looked at the test again. It still runs on every change, and it printed 168 times faster.

A number that good deserves suspicion. In the log, just above it, the same error appeared 750 times. The test mounts 150 buttons, five times over, and that makes 750. Every normal button was crashing before it rendered.

The likely reason is a change from June, which stopped separate parts of a page from sharing a theme by accident. That was right, but this test had relied on the accident. Its slow side had been measuring how long an error takes. The only thing the test insisted on was that the fast side is faster, so it stayed green.

## What I can say today

For one simple button, measured by me in May 2026, the prepared version was 11 to 25 times faster to mount. I have no valid timing after that.

There’s a better way to say it, and it doesn’t need a clock. The normal button takes nine mounting steps, and the prepared one takes one. A test counts them, and the count is the same on every machine.
