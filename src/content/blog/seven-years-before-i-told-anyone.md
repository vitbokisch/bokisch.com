---
title: I built React libraries for seven years and told nobody
description: I started them in 2018 and first wrote about them in 2026. This is what I missed by waiting.
date: 2026-04-30T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Vitus Labs, Open source]
cover: /og/seven-years-before-i-told-anyone.png
coverAlt: I built React libraries for seven years and told nobody
---

I made the first repository on 8 October 2018. It was a grid for React, and it was called coolgrid. Six weeks later came rocketstyle, a way to describe all the looks of a component in one place.

I announced them on 30 April 2026.

In between they grew into fifteen packages under the name Vitus Labs, and they’ve been running in production since 2019. I just never told anyone about them.

## What I was waiting for

In the announcement I wrote that the new version was stable enough that I was willing to put my name on it. But my name had already been on it for seven years.

I’d written the same kind of code many times by then. You pick a component library, you hit a limit, and you end up building parts of it again. I built mine so that I wouldn’t have to do that any more, and then I didn’t tell anyone who had the same problem.

Waiting didn’t make it better, either. In 2025 I made twelve commits in the whole year.

## What it cost

**One user finds one user’s bugs.** I knew about the problems and worked around them. Someone new would have run into them and told me.

**The documentation was never tested.** When I finally published examples, [some of them didn’t work](/blog/the-examples-didnt-run/). It takes a stranger to find that out, and I hadn’t given any stranger a reason to try.

**Nobody could disagree.** It’s easy to like an idea when you’re the only one looking at it.

## What changed

Version 2 was written from scratch, with tests, and I published it with a long post about everything it does.

It didn’t bring a crowd. The main repository has three stars. One of the packages gets about 700 downloads a week, and some of those are robots. I mention it because posts like this one usually end with a big number.

But I work on it a lot more. In 2026 I’ve made 228 commits there, after twelve the year before. And once other people could read my claims, I went back and checked them. [Several were wrong](/blog/my-5-kb-css-engine-weighs-7/).

I now build [Pyreon](https://pyreon.dev) in the open from the start, including the benchmarks I lose and the results I take back.

If you have something in a repository that you’ve never told anyone about, write one paragraph about it. You’ll find out quickly which parts you can’t explain.
