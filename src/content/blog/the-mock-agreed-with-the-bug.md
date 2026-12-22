---
title: The mock agreed with the bug
description: A page said “nothing here yet” for six weeks while the data was sitting in the database. All tests passed, because the fake server had the same outdated idea as the page.
date: 2026-12-22T04:00:00Z
tags: [Testing, Web]
draft: true
cover: /og/the-mock-agreed-with-the-bug.png
coverAlt: The mock agreed with the bug
---

A page in a private project of mine lists things that people have created. For six weeks it said that there was nothing yet. The database was full of them.

Nobody saw an error, because there was none. An empty list is a perfectly normal thing to show.

## Two small changes

The API used to return a list under one name. Then all the lists in the system were made to look the same, and the name changed. This page still asked for the old one:

```ts
const items = response.oldName ?? []
```

The part after the question marks was meant kindly. If something is missing, show an empty list and don’t crash. So a mismatch between two programs turned into a friendly message.

## Why the tests were green

The page had browser tests. For speed they didn’t use the real server. They used a stand-in that returns prepared answers, and those answers were written when the page was. They had the old name.

So the page expected the old name, the stand-in supplied it, and the test confirmed that they understood each other. They did. They just no longer had anything to do with the real server.

When I looked further, it wasn’t one page. Seventeen test files had answers that the server would never give.

## What would have caught it

**A stand-in that follows the server’s own description.** An API can publish the shape of every answer. If the prepared answers are checked against it, a renamed field breaks the test on the day it’s renamed.

**A page that knows missing from empty.** If the list isn’t there at all, something went wrong, and the page should say so. Only a real, empty list deserves the friendly message.

**A few tests that use everything for real.** They’re slow, so you only want a handful. One that creates something, opens the page and looks for it would have been enough.

## The lesson I keep relearning

A stand-in is a copy of your assumptions. It can tell you whether your code matches what you believe. It can’t tell you whether what you believe is still true.

And `?? []` is worth a second look wherever it appears. It’s an answer to the question “what if this is missing?”, and the answer is often “then I’d like to know”.
