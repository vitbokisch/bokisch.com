---
title: My storage benchmark was timing an error
description: My library looked slower than Zustand, so I wrote it down as a trade-off. It turned out that the benchmark never saved anything.
date: 2026-12-22T18:00:00Z
tags: [Pyreon, Performance, Testing]
cover: /og/the-loss-that-was-a-typeerror.png
coverAlt: My storage benchmark was timing an error
---

Pyreon has a small library that keeps a value in the browser’s storage. In July 2026 I compared it with Zustand and Jotai. Writing a value was about 1.4 times slower than with Zustand.

I try to publish losses as readily as wins, so I wrote it down with a reason: storage itself is slow, and next to it the difference hardly matters.

## The parts didn’t add up

A few days later I went looking for the lost time. I measured each step of a write separately:

| Step                       | Time       |
| -------------------------- | ---------- |
| Update the value           | 4 ns       |
| Turn it into text          | 24 ns      |
| Hand it to the storage     | 6 ns       |
| **All steps together**     | **35 ns**  |
| **The write, as measured** | **596 ns** |

More than 500 nanoseconds were missing. They were spent on an error. The benchmark replaced the browser’s storage with a simple fake, and the fake had a method called `setItem`. My library expected one called `set`. So each write called a function that didn’t exist and threw a `TypeError`.

## Why I never saw the error

The library catches errors when it writes. It has to: a browser’s storage can be full, and that shouldn’t crash your page. But it also hid my mistake on every write.

Two other things should have caught it:

- **TypeScript** would have flagged the wrong method at once, but the benchmark folder wasn’t part of the type check.
- **The benchmark had a correctness check.** It wrote 5 and read back 5. But the value came from memory, and the storage was empty.

## After the fix

With the right method, a write takes 33 nanoseconds, against 397 for Zustand. That’s my own benchmark on my own laptop, so take the size of the gap with care. One loss was real and is still there: reading a value takes 4 nanoseconds, and Zustand needs 3.

The correctness check now reads the storage after each library has written to it, not only the value in memory.

## Losses need checking too

When a result looks too good, I look for the mistake. I’ve had to take back a few of those.

This one looked bad, so I believed it and published it. It was just as wrong, and it kept me from finding a broken test.
