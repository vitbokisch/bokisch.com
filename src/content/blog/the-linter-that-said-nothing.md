---
title: The linter that said nothing for 39 releases
description: A fix for “command not found” turned my linter into a program that starts, does nothing and reports success. It shipped that way for eight weeks.
date: 2026-12-22T19:00:00Z
tags: [Pyreon, Testing, Tooling]
cover: /og/the-linter-that-said-nothing.png
coverAlt: The linter that said nothing for 39 releases
---

Pyreon has a linter, `pyreon-lint`. In a fresh checkout it sometimes failed with “command not found”, because the command pointed at a file that didn’t exist until the first build.

In May 2026 I fixed that with a tiny wrapper that is always there:

```ts
#!/usr/bin/env node
import('../lib/cli.js')
```

I ran it, the error was gone, and the exit code was 0. I noted that as the proof and merged.

## Who starts the program

The linter’s own file ended with a common guard: start only if this file is the one being run. It lets tests import the file without setting it off.

Now the wrapper was the file being run. The linter was only imported, so it did what an imported file should do. It loaded, waited to be called, and the process ended with 0.

A linter that finds nothing wrong prints nothing and returns 0. A linter that never looked does the same.

## Why nothing noticed

The linter had plenty of tests. They called its main function directly, and that function worked. Nobody tested the command that people type.

It went out in 39 releases, from 14 May to 9 July. The main `pyreon lint` command starts the linter another way and kept working, which helped to hide the problem. If your script called `pyreon-lint` directly in those weeks, your code was never checked.

The fix is as small as the bug. The wrapper now calls the function:

```ts
import('../lib/cli.js').then(({ runCli }) => {
  const code = runCli(process.argv.slice(2))
  if (code !== null) process.exit(code)
})
```

The test took more thought. It builds the package, runs the real command on a file with a mistake in it, and expects an exit code of 1.

## Zero is not evidence

My proof in May was “exit code 0”. For most programs that’s a fair sign. For a checker it’s the one result that tells you nothing, because it’s also what you get when the checker is broken.

So when I add a check now, I first give it something bad and watch it fail. It takes a minute. After that, its silence means something.
