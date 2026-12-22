---
title: 862 tests passed, and the app froze
description: I slowed a timer down to save battery. Every test was green and the measurement looked good. Nine hours later I reverted it.
date: 2026-12-22T09:00:00Z
tags: [Testing, Swift]
cover: /og/tests-that-never-touched-the-timer.png
coverAlt: 862 tests passed, and the app froze
---

An animated screen in an iOS app spent most of its time standing still. A timer still woke it 60 times a second to draw nothing, which cost 6.6% of a CPU core in the simulator. With the timer off it was 0.33%.

So I gave the screen two timers, one at 60 ticks a second and one at 15, and switched to the slow one whenever nothing moved. All 862 tests passed. The CPU figure went down. I merged it.

Nine hours later I reverted it, because the main action on that screen no longer did anything.

## A timer that starts only once

Both timers were Combine publishers. To switch, I cancelled one connection and connected the other. Reduced to a single timer, that is this:

```swift
let timer = Timer.publish(every: 1 / 60, on: .main, in: .common)
var link = timer.connect()

link.cancel()
link = timer.connect() // no error, and no more ticks
```

Once you cancel a publisher like this, it stays silent. Connecting it again looks fine and does nothing. In a small test outside the app I counted 12 ticks before the cancel and 0 after it.

The first switch back to the fast timer stopped the clock for good, and everything that waited for a tick waited forever. The fix is to create a new publisher on every switch.

## What the tests were testing

The tests called the update function themselves: move the clock forward by 16 milliseconds, then look at the result. That is a good way to test what one tick does. It can’t tell you whether any tick arrives.

My change was only about ticks arriving. I had touched the one thing that none of the 862 tests used.

The first test I wrote for it opened the screen in a real window and waited for the clock. It passed. Then I ran it against the broken version, and it passed there too. The clock in that test had never slowed down, so it never had to speed up again.

## What I do now

- **I put the bug back.** A regression test isn’t finished until I’ve seen it fail on the code it is meant to catch.
- **One test uses the real clock.** If a change decides _when_ code runs, at least one test has to wait for it like a user does.
- **I say what I measured.** The second version cut idle CPU from 4.9% to 2.5%, in the simulator. That is a promising number, and it isn’t battery life.
