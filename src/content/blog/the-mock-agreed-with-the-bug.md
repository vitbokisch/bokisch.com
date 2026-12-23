---
title: When the mocked API is out of date
description: A page said “nothing here yet” for six weeks while the data was in the database. The tests passed, because the mock was as outdated as the page.
date: 2026-12-22T04:00:00Z
tags: [Testing, Web]
draft: true
cover: /og/the-mock-agreed-with-the-bug.png
coverAlt: When the mocked API is out of date
---

A page in a private project of mine lists things that people have created. For six weeks it said that there was nothing yet. The database was full of them.

Nobody saw an error, because there was none. An empty list is a perfectly normal thing to show.

## Two small changes

The API used to return a list under one name. Then all the lists in the system were made to look the same, and the name changed. This page still asked for the old one:

```ts
const items = response.oldName ?? []
```

The `?? []` was there so that the page wouldn’t crash if something was missing. Because of it, a wrong field name looked like an empty list.

## Why the tests were green

The page had browser tests. For speed they didn’t use the real server. They used a stand-in that returns prepared answers, and those answers were written when the page was. They had the old name.

So the page and the stand-in agreed with each other, and neither of them matched the real server.

It wasn’t only this page. Seventeen test files had answers that the server would never give.

## What would have caught it

**A stand-in that follows the server’s own description.** An API can publish the shape of every answer. If the prepared answers are checked against it, a renamed field breaks the test on the day it’s renamed.

**A page that knows missing from empty.** If the list isn’t there at all, something went wrong, and the page should say so. Only a real, empty list deserves the friendly message.

**A few tests that use everything for real.** They’re slow, so you only want a handful. One that creates something, opens the page and looks for it would have been enough.

I’d also take a second look at every `?? []`. If the data is missing, you usually want to know about it.
