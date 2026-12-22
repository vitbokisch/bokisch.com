---
title: Nineteen people, nine places in the queue
description: Twenty people went for the last place at the same moment. One got it. The rest were told where they stood on the waiting list, and most of them were told wrong.
date: 2026-12-22T06:00:00Z
tags: [Databases, Testing]
cover: /og/nineteen-people-nine-places.png
coverAlt: Nineteen people, nine places in the queue
---

Picture a sign-up form with a limited number of places and one left. Twenty people press the button at the same moment. One of them should get it, and nineteen should land on the waiting list as numbers 1 to 19.

In my race test, one person did get the place. The other nineteen were given nine different numbers between them. Several people were all number 3.

The code had tests for the waiting list, and those ran on real PostgreSQL. That is why I trusted it.

## The same engine, one query at a time

The tests used PGlite, which is PostgreSQL compiled to run inside the test process. It is fast, it needs no setup, and it behaves like PostgreSQL in nearly every way.

It also runs one query at a time. Two sign-ups can’t collide in it, so a test of twenty at once is a test of twenty in a row.

Against a PostgreSQL server with real connections, two bugs appeared.

**The time was too early.** Each row stored `now()`, and the list was sorted by it. In PostgreSQL `now()` is the moment the transaction began. All twenty began together and then waited for the same lock, so the order they were stored in had little to do with the order they got through. `clock_timestamp()`, taken after the lock, gives the real order.

**The time was too short.** To find someone’s position, the code read the time into JavaScript and asked how many rows were at or before it. PostgreSQL keeps microseconds and a JavaScript `Date` keeps milliseconds. Cut off the last three digits and a row can end up later than itself, so it didn’t count itself. The comparison now happens inside the database.

Fixing only the first bug gave nineteen different numbers that still weren’t 1 to 19. It took both.

## The deadlock next door

A load test on the same kind of server found another one. When several people went for the same thing at once, 3 of 180 attempts ended in an error, and the slowest 5% took over 761 milliseconds.

PostgreSQL had found a deadlock. Two inserts were each waiting for the other, and after a second it cancelled one. Now every writer takes a lock on the thing itself first, always in the same order. The slowest 5% start at 9.4 milliseconds, with no errors.

## What I keep

Most of the tests still run in PGlite, because fast tests get run. Next to them there is one small script that starts a real server, opens real connections and lets them race. It checks the rules that only matter when two people arrive together, and it’s the only place where they do.
