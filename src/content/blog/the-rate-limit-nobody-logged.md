---
title: The rate limit nobody logged
description: My browser tests failed at random. The server was refusing requests and had no record of it, because the part that refused ran before the part that wrote things down.
date: 2026-12-22T13:00:00Z
tags: [Testing, Web]
cover: /og/the-rate-limit-nobody-logged.png
coverAlt: The rate limit nobody logged
---

In a private project of mine, the browser tests started to fail. It was a different test each time, and every one of them passed when I ran it alone.

The usual name for that is a flaky test, and the usual cure is a retry. I looked at the screenshots instead. They all showed the same message: “Query failed”.

## Zero errors

I searched the server’s log for errors in that period. There were none. No failures, no refusals, nothing slow.

That pointed at the browser, and it was wrong. The API allows each visitor a certain number of requests per minute. All the tests run at the same time from one machine, so to the API they’re a single, very busy visitor. After a while it began to refuse them with status 429, too many requests.

It said nothing about it in the log because of the order of two lines:

```ts
app.use(rateLimit())
app.use(requestLogger())
```

A request passes through these from top to bottom. The limiter answered the request itself, so it never reached the logger. The better the limiter worked, the less I knew about it.

Most of the services in the project had the two lines in that order.

## Raising the limit made it worse

My first fix was to raise the limit for tests. More requests got through, the database had more to do at once, and other tests began to time out.

Then I counted the requests. One run of the tests sent about 860 live queries. Most were the same few pages asking for the same data again and again.

Few of those tests were about the queries. They checked a menu or a form that happened to sit on a page with charts. I gave those pages fixed answers and kept real queries where they were the point. That left about 120.

The whole suite went from 3.2 minutes to 1.6, and all 190 tests passed three times in a row.

## What stayed with me

- **The logger goes first.** Anything that can answer a request has to run after the thing that writes requests down.
- **“Query failed” isn’t an error message.** The browser knew that the status was 429 and kept it to itself.
- **A zero in a log means little until you’ve seen that log record a one.** Cause the error once, on purpose, and check that it shows up.

Random failures are often one regular failure seen from the wrong place. This one came whenever the run had used up its requests. Only the test standing there when it happened was random.
