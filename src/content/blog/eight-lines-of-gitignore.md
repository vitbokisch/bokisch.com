---
title: Eight lines of .gitignore, 861 MB
description: In 2023 I deleted eight lines from a .gitignore. Three years later a CI job sat still for 34 minutes, and nothing in the repository explained why.
date: 2026-12-22T15:00:00Z
tags: [Vitus Labs, Git, CI]
cover: /og/eight-lines-of-gitignore.png
coverAlt: Eight lines of .gitignore, 861 MB
---

In August 2026 a CI job in the [Vitus Labs UI system](https://github.com/vitus-labs/ui-system) hung for 34 minutes. Another took 15. Both were stuck on the first step, checking out the code.

The code is a few megabytes of TypeScript. The jobs were downloading 861 MB.

## The eight lines

The repository used Yarn 2 at the time, and its `.gitignore` had two blocks for it. The first, shortened:

```text
.yarn/*
!.yarn/cache
!.yarn/patches
```

And right below it:

```text
.pnp.*
.yarn/*
!.yarn/patches
```

Yarn’s documentation offers both and asks you to pick one. The first block commits the package cache to Git, so nobody has to install anything. The second keeps the cache out.

With both in the file, the later one won, and the cache stayed out. They look like a careless duplicate.

In July 2023 I removed the second block. The commit is called “Update depencencies, fixes”, typo included, and it changes 1,862 files. 1,784 of them are zip archives that Git had been ignoring until that moment.

I can’t tell you what I was thinking, because the commit message doesn’t say.

## Deleting them didn’t help

In February 2026 the project moved to Bun, and the archives were deleted. The working tree has been clean since.

Git keeps history, though, and by then it held 3,443 archives, counting every updated version. A normal clone downloads all of them, including the ones that no longer exist in any branch. Jobs that need the full history, to work out which packages changed since the last release, did that on every run.

Nothing you can see in the repository tells you this. There is no `.yarn` folder and no mention of Yarn. To find it, you have to ask Git for its largest objects:

```sh
git rev-list --objects --all |
  git cat-file --batch-check='%(objectsize) %(rest)' |
  sort -n | tail -20
```

## One line back

The complete cure is to rewrite history without the archives. That changes the id of every later commit and breaks clones, forks and the commit links in changelogs that are already on npm. I didn’t want that.

[The fix](https://github.com/vitus-labs/ui-system/pull/357) is a setting on the checkout step:

```yaml
- uses: actions/checkout@v7
  with:
    fetch-depth: 0
    filter: blob:none
```

This downloads the full history of commits, but fetches file contents only when something asks for them.

| Clone       | Download | Time                 |
| ----------- | -------- | -------------------- |
| Full        | 861 MB   | more than 15 minutes |
| `blob:none` | 2.7 MB   | 5 seconds            |

Every job also got a 20-minute limit. Only 3 of the 13 had one before, and GitHub’s default is six hours.

## What I took from it

- A commit that touches 1,862 files is too big to review, so nobody will notice the part that matters.
- When two config blocks contradict each other, one of them is doing something. Find out which before removing either.
- If a clone feels slow, run the command above. It takes seconds, and the answer may be older than your current tooling.
