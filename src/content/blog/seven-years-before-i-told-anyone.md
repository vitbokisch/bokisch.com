---
title: Seven years before I told anyone
description: I started my React libraries in 2018 and first wrote about them in 2026. What that silence cost, and what publishing changed.
date: 2026-04-30T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Vitus Labs, Open source]
cover: /og/seven-years-before-i-told-anyone.png
coverAlt: Seven years before I told anyone
---

I made the first repository on 8 October 2018. It was a grid for React, and it was called coolgrid. Six weeks later came rocketstyle, a way to describe all the looks of a component in one place.

I announced them on 30 April 2026.

In between they grew into fifteen packages under the name Vitus Labs, and they’ve been running in production since 2019. I just never told anyone about them.

## What I was waiting for

In the announcement I wrote that the new version was stable enough that I was willing to put my name on it. That sentence says more than I meant it to. The name on it had been mine for seven years.

I’d written the same kind of thing many times by then. You reach for a component library, you hit a limit, and you end up building parts of it again. I had built it so that I’d never have to do that again, and I kept it to myself, so that everyone else could.

Waiting didn’t make it better, either. In 2025 I made twelve commits in the whole year.

## What it cost

**One user finds one user’s bugs.** I knew where every sharp edge was and walked around it. Someone new would have walked into it and told me.

**The documentation was never tested.** When I finally published examples, [some of them didn’t work](/blog/the-examples-didnt-run/). It takes a stranger to find that out, and I hadn’t given any stranger a reason to try.

**Nobody could say no.** An idea that you only discuss with yourself wins every time.

## What changed

Version 2 was written from scratch, with tests, and I published it with a long post about everything it does.

It didn’t bring a crowd. The main repository has three stars. One of the packages gets about 700 downloads a week, and some of those are robots. I mention it because posts like this one usually end with a big number.

What it did change is the work. This year I’ve made 228 commits there, after those twelve. A claim that other people can read has to be true, so I went back and checked mine, and [several weren’t](/blog/my-5-kb-css-engine-weighs-7/). None of that would have happened in a quiet repository.

I now build [Pyreon](https://pyreon.dev) in the open from the start, including the benchmarks I lose and the results I take back.

If you have something in a repository that you’ve never told anyone about, write one paragraph about it. You’ll find out quickly which parts you can’t explain.
