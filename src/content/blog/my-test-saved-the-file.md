---
title: My test saved the file. The app didn’t
description: A helper made the tests wait for the disk. For thirteen days nobody noticed that the app never waited.
date: 2026-12-22T08:00:00Z
tags: [Testing, Swift]
cover: /og/my-test-saved-the-file.png
coverAlt: My test saved the file. The app didn’t
---

An app I work on writes its state to disk after every action. For a while it did that on the main thread, and you could feel it: the slowest update took 38 milliseconds, more than two frames, where it used to take 0.17.

All 379 tests passed with the hitch in place, because none of them measured time.

Moving the write to a background queue brought the slowest update down to 0.11 milliseconds. It also moved a bug in.

## The helper

A test that saves and then reads the file now had to wait for the queue. So the test suite got a helper, something like `waitForPendingSaves()`, and the tests were green again.

There was one more place that saved: the handler that runs when the app goes to the background. It is the last chance to store what the user just did, because iOS can suspend the process a moment later.

That handler had a test:

```swift
app.didEnterBackground()
waitForPendingSaves()
#expect(savedState() == currentState)
```

It passed, and the app was broken. The handler only put the write in the queue and returned. The second line is the step that the app was missing, and the test did it on the app’s behalf.

## Six leftover files

The gap was there for thirteen days before release. The hint was a folder with six temporary files that shouldn’t have been there. An atomic write creates a temporary file first and renames it at the end, so a leftover one means that something started to save and never finished.

I can’t prove that this bug left all six, since a test run that gets killed can do the same. They were enough to make me read the handler again.

The fix is one line: the background handler waits for the write. Everywhere else it still happens in the queue.

## The question I ask now

When a test needs a helper before it can pass, I ask who calls that helper in the real app. If the answer is nobody, the test is describing an app that doesn’t exist.
