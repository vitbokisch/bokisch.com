---
title: My linter checked nothing for eight weeks
description: After a small fix, the lint command reported success without looking at any code. It went out in 39 releases before I noticed.
date: 2026-12-22T21:00:00Z
tags: [Pyreon, Testing, Tooling]
cover: /og/the-linter-that-said-nothing.png
coverAlt: My linter checked nothing for eight weeks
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

A linter that finds no mistakes also prints nothing and returns 0, so it looked fine.

## Why nothing noticed

The linter had plenty of tests. They called its main function directly, and that function worked. Nobody tested the command that people type.

It went out in 39 releases, from 14 May to 9 July. The main `pyreon lint` command starts the linter another way and kept working, which helped to hide the problem. If your script called `pyreon-lint` directly in those weeks, your code was never checked.

The fix is small. The wrapper now calls the function:

```ts
import('../lib/cli.js').then(({ runCli }) => {
  const code = runCli(process.argv.slice(2))
  if (code !== null) process.exit(code)
})
```

The test took more thought. It builds the package, runs the real command on a file with a mistake in it, and expects an exit code of 1.

## Make it fail first

My proof in May was “exit code 0”. For a linter that doesn’t prove much, because you get the same result when it’s broken.

When I add a check now, I first give it something bad and make sure that it fails. It takes a minute.
