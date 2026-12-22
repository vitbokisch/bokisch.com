---
title: 44 times faster, then 25, then 11
description: I measured the same compiler optimization three times and got a smaller number each time. Later I found out that the test had been timing crashes.
date: 2026-12-22T16:00:00Z
tags: [Pyreon, Performance, Testing]
cover: /og/44-times-faster-then-11.png
coverAlt: 44 times faster, then 25, then 11
---

In Pyreon’s design system, a button goes through five layers before it becomes HTML: styles, default attributes, an element, a wrapper and the styled tag. Most buttons on a page never change, so I taught the compiler to run those layers once, during the build, and keep only the finished HTML.

On the day I merged it, my test said it was 44 times faster.

| When       | Normal               | Prepared by the compiler | Ratio |
| ---------- | -------------------- | ------------------------ | ----- |
| April 2026 | 8.8 ms for 200       | 0.2 ms                   | 44×   |
| 18 May     | about 5.1 ms for 200 | 0.2 ms                   | 25×   |
| 28 May     | about 8.6 ms for 150 | about 0.8 ms             | 11×   |

The optimization didn’t get worse. My measurements got more realistic.

## From 44 to 25: the slow side got faster

To find out why a normal button was so slow, I had looked inside. It worked out its styles 22 times, even when the answer was already in a cache. I fixed that within two hours of merging the 44.

Everyone got that improvement, including people who never turn the new option on. It also cut my number almost in half.

## From 25 to 11: a more realistic button

The first test used the simplest button possible, after a few warm-up rounds. The next one had an element inside and no warm-up, which is closer to what a page does when it loads.

## How precise was 44?

Not very. The browser’s clock moves in steps of a tenth of a millisecond, and the fast side took two steps. One step more or less would have made it 88 or 29. That’s too rough to put in a headline.

## Then it said 168

In December I looked at the test again. It still runs on every change, and it printed 168 times faster.

That looked too good, so I read the rest of the log. The same error was in there 750 times. The test mounts 150 buttons, five times over, and that makes 750. Every normal button was crashing before it rendered.

The likely reason is a change from June, which stopped separate parts of a page from sharing a theme by accident. That was right, but this test had relied on the accident. So the slow side was measuring how long it takes to throw an error. The test only checks that the fast side is faster, so it stayed green.

## What I can say today

For one simple button, measured by me in May 2026, the prepared version was 11 to 25 times faster to mount. I have no valid timing after that.

What I can say for sure is that a normal button takes nine mounting steps and a prepared one takes one. A test counts them, and the count is the same on every machine.
