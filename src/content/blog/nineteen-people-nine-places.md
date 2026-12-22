---
title: Testing a waiting list with twenty people at once
description: Twenty people went for the last place at the same moment. One got it, and most of the others were shown the wrong position on the waiting list.
date: 2026-12-22T06:00:00Z
tags: [Databases, Testing]
cover: /og/nineteen-people-nine-places.png
coverAlt: Testing a waiting list with twenty people at once
---

Picture a sign-up form with a limited number of places and one left. Twenty people press the button at the same moment. One of them should get it, and nineteen should land on the waiting list as numbers 1 to 19.

In my race test, one person did get the place. The other nineteen were given nine different numbers between them. Several people were all number 3.

The waiting list had tests, and they ran on real PostgreSQL, so I’d trusted it.

## The same engine, one query at a time

The tests used PGlite, which is PostgreSQL compiled to run inside the test process. It is fast, it needs no setup, and it behaves like PostgreSQL in nearly every way.

It also runs one query at a time. Two sign-ups can’t collide in it, so a test with twenty people at once is really a test with twenty people in a row.

Against a PostgreSQL server with real connections, two bugs appeared.

The first was about when the time is taken. Each row stored `now()`, and the list was sorted by it. In PostgreSQL `now()` is the moment the transaction began. All twenty began together and then waited for the same lock, so the order they were stored in had little to do with the order they got through. `clock_timestamp()`, taken after the lock, gives the real order.

The second was about precision. To find someone’s position, the code read the time into JavaScript and asked how many rows were at or before it. PostgreSQL keeps microseconds and a JavaScript `Date` keeps milliseconds. Without the last three digits, a row could look newer than the time I compared it with, so it didn’t count itself. The comparison now happens inside the database.

With only the first fix I got nineteen different numbers, but they still weren’t 1 to 19.

## And a deadlock

A load test on the same kind of server found another one. When several people went for the same thing at once, 3 of 180 attempts ended in an error, and the slowest 5% took over 761 milliseconds.

PostgreSQL had found a deadlock. Two inserts were each waiting for the other, and after a second it cancelled one. Now every writer takes a lock on the thing itself first, always in the same order. The slowest 5% start at 9.4 milliseconds, with no errors.

## One slow test is enough

Most of the tests still run in PGlite, because they’re fast. I added one small script that starts a real server, opens real connections and lets them race. It only checks what can go wrong when two people arrive at the same time.
