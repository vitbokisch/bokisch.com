---
title: My flaky tests were hitting a rate limit
description: Browser tests failed at random, and the server log showed nothing. The API was refusing requests before they reached the logger.
date: 2026-12-22T12:00:00Z
tags: [Testing, Web]
cover: /og/the-rate-limit-nobody-logged.png
coverAlt: My flaky tests were hitting a rate limit
---

In a private project of mine, the browser tests started to fail. It was a different test each time, and every one of them passed when I ran it alone.

The usual name for that is a flaky test, and the usual cure is a retry. I looked at the screenshots instead. They all showed the same message: “Query failed”.

## Zero errors

I searched the server’s log for errors in that period. There were none, and nothing slow either. So I suspected the browser, and I was wrong. The API allows each visitor a certain number of requests per minute. All the tests run at the same time from one machine, so to the API they’re a single, very busy visitor. After a while it began to refuse them with status 429, too many requests.

It said nothing about it in the log because of the order of two lines:

```ts
app.use(rateLimit())
app.use(requestLogger())
```

A request passes through these from top to bottom. The limiter answered the request itself, so it never reached the logger.

Most of the services in the project had the two lines in that order.

## Raising the limit made it worse

My first fix was to raise the limit for tests. More requests got through, the database had more to do at once, and other tests began to time out.

Then I counted the requests. One run of the tests sent about 860 live queries. Most were the same few pages asking for the same data again and again.

Few of those tests were about the queries. They checked a menu or a form that happened to sit on a page with charts. I gave those pages fixed answers and kept real queries where they were the point. That left about 120.

The whole suite went from 3.2 minutes to 1.6, and all 190 tests passed three times in a row.

## What I’d check next time

- Is the logger first? Anything that can answer a request has to run after it.
- Does the message say what happened? The browser knew that the status was 429, but it only showed “Query failed”.
- Does the log work at all? Cause the error once on purpose and see if it shows up.

The failures weren’t random, by the way. They started whenever the run had used up its requests. The only random thing was which test was running at that moment.
