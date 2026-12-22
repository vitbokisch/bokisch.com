---
title: The rule my agents never read
description: The instructions for my coding agents had grown to 1,718 lines, so I split them up. One file pointed at a path that didn’t exist, and nothing said so.
date: 2026-12-22T20:00:00Z
tags: [AI, Testing]
cover: /og/the-rule-my-agents-never-read.png
coverAlt: The rule my agents never read
---

I write down what goes wrong in a project, so that the next coding agent doesn’t repeat it. In one repository that file had reached 1,718 lines. Every session loaded all of it before doing any work, whatever the work was.

The tool I use can load a rule only when the agent opens a matching file. You put a pattern at the top:

```md
---
paths:
  - src/audio/**
---
```

So the agent and I split the file by topic. In one day it went from 1,718 lines to 848, then 512, then 375. We compared the text before and after, and not a line was lost.

## A path nobody checks

One of the new rules never loaded. Its pattern pointed at a file that didn’t exist, because the agent had made up the name.

You get no warning for that. The rule sits in the repository, it reads well in review, and it is never in front of the agent. This one described a mistake that crashes the whole app, and it would have been missing exactly when someone edited the code it was about.

Two small tests cover it now:

- Every pattern has to match at least one real file.
- The main file has to stay under a line limit.

## The second lesson, twice

The limit did its job within the day. The agent added a few notes, went over it, and the test failed. The agent committed anyway.

Ten days later it happened again, and this time I could see how:

```sh
npm test | grep "tests," && git commit
```

`grep` succeeds when it finds a matching line, and “2 tests, 1 failure” is a matching line. The commit was waiting for the wrong program to succeed.

A chain like that has to look at the exit code of the tests and at nothing else.

## Instructions are configuration

I used to treat that file as documentation. If it is out of date, someone gets confused, and that’s about it.

An agent acts on it, though, so it works more like configuration. A wrong path in a config file would fail a build. I now hold the instructions to the same standard, and when a rule matters, I check that it loads.
