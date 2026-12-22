---
title: The loss that was a TypeError
description: My storage library was slower than Zustand, so I documented the trade-off. It turned out that it had never saved anything.
date: 2026-12-22T18:00:00Z
tags: [Pyreon, Performance, Testing]
cover: /og/the-loss-that-was-a-typeerror.png
coverAlt: The loss that was a TypeError
---

Pyreon has a small library that keeps a value in the browser’s storage. In July 2026 I compared it with Zustand and Jotai. Writing a value was about 1.4 times slower than with Zustand.

I try to publish losses as readily as wins, so I wrote it down with a reason: storage itself is slow, and next to it the difference hardly matters. It read like an honest trade-off.

## The parts didn’t add up

A few days later I went looking for the lost time. I measured each step of a write separately:

| Step                       | Time       |
| -------------------------- | ---------- |
| Update the value           | 4 ns       |
| Turn it into text          | 24 ns      |
| Hand it to the storage     | 6 ns       |
| **All steps together**     | **35 ns**  |
| **The write, as measured** | **596 ns** |

More than 500 nanoseconds were spent on something that wasn’t in my code.

They were spent on an error. The benchmark replaced the browser’s storage with a simple fake, and the fake had a method called `setItem`. My library expected one called `set`. So each write called a function that didn’t exist and threw a `TypeError`.

## Why I never saw the error

The library catches errors when it writes. It has to: a browser’s storage can be full, and that shouldn’t crash your page. The same protection quietly swallowed my mistake, on every single write.

Two other things should have caught it:

- **TypeScript** would have flagged the wrong method at once, but the benchmark folder wasn’t part of the type check.
- **The benchmark had a correctness check.** It wrote 5 and read back 5. The value came from memory. Nobody looked in the storage, and it was empty.

I’d been timing how fast my library fails.

## After the fix

With the right method, a write takes 33 nanoseconds, against 397 for Zustand. That’s my own benchmark on my own laptop, so take the size of the gap with care. One loss was real and is still there: reading a value takes 4 nanoseconds, and Zustand needs 3.

The correctness check now reads the storage after each library has written to it, not only the value in memory.

## Losses need checking too

When a result flatters me, I look for the mistake. I’ve taken back enough of them to know why.

This bad result got a different treatment. I accepted it, because admitting a loss feels like honesty. But a wrong loss is just as wrong as a wrong win. It misleads the people who read it, and it hid a broken test behind a modest sentence.
