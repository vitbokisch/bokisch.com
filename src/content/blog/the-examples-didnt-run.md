---
title: The examples in my own posts didn’t run
description: I announced a library with code that called a method it doesn’t have. The README had its own mistake. Now my examples are real files.
date: 2026-05-14T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Vitus Labs, Documentation, Testing]
cover: /og/the-examples-didnt-run.png
coverAlt: The examples in my own posts didn’t run
---

When I announced my React libraries in April 2026, the post had an example with a line like this:

```ts
Button.theme.size({ small: { fontSize: 14 } })
```

It reads well. There’s no such method and there never was.

I wrote both the library and the example. I clearly never ran the example.

## It wasn’t the only one

Later I went through everything I’d published and tried it:

- The first example in the README of rocketstyle sets up a theme and leaves out the step that turns the theme into CSS. It runs without an error and shows an unstyled button.
- The documentation used `states` as the name of a dimension. The real name is `state`. One letter, and the story comes out empty.
- A post claimed that AI agents get the library right on the first try. I had never tested that. I’d seen it go well a few times and turned it into a fact.

The second kind of mistake is the worst. An example that crashes tells you that something’s off. An example that runs and does nothing makes you think you’re the problem.

## Why it happens to authors

A reader follows the example. I was reading what I meant. When a step is missing, my head fills it in.

Compilers don’t have that problem, but nobody shows them the README. The code in a text file is the only code in the repository that no tool ever checks, and it’s the first code that most people see.

## Examples are files now

The fix is to stop typing code into documents.

In the Vitus Labs documentation, an example is a normal source file. The page runs it and also shows its text, so what you read is what you see working. If I rename something, the type check fails before the page is wrong.

This site does the same. The [open source page](/open-source/) shows the source of a component and runs that component right next to it. Both come from one file:

```ts
import source from 'virtual:snippet/src/islands/PriceRow.tsx'
```

Short pieces inside an article, like the ones above, are still typed by hand. That’s the gap I haven’t closed.

## The useful test

There’s a cheap way to check the rest. Open an empty project, copy exactly what the reader would copy, and do nothing else. No fixing, no filling in.

If you wrote the library, you’ll want to add the missing line without thinking. That line is what the reader doesn’t have.
