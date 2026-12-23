---
title: Splitting a 1,718-line rules file for my coding agents
description: The file had become too long to load every time, so I split it up. One of the new rules never loaded, and nothing warned me.
date: 2026-12-22T19:00:00Z
tags: [AI, Testing]
cover: /og/the-rule-my-agents-never-read.png
coverAlt: Splitting a 1,718-line rules file for my coding agents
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

You get no warning for that. The rule looks fine in review, but the agent never sees it. This one was about a mistake that crashes the whole app.

Two small tests cover it now:

- Every pattern has to match at least one real file.
- The main file has to stay under a line limit.

## The agent committed anyway

The limit was useful the same day. The agent added a few notes, went over it, and the test failed. But the agent still committed.

Ten days later it happened again, and this time I could see how:

```sh
npm test | grep "tests," && git commit
```

`grep` succeeds when it finds a matching line, and “2 tests, 1 failure” is a matching line. So the commit went through. The command has to use the exit code of the tests themselves.

## Treat it like config

I used to treat that file as documentation, where an outdated line isn’t a big problem. But an agent acts on it, so it’s closer to a config file, and a wrong path in a config file would fail the build. When a rule matters, I now check that it loads.
