---
title: Why a login page loaded 1.7 MB of JavaScript
description: Most of it was a chart library, and there are no charts on a login page. The cause was a small helper function.
date: 2026-12-22T03:00:00Z
tags: [Web, Performance]
draft: true
cover: /og/the-login-page-that-downloaded-the-charts.png
coverAlt: Why a login page loaded 1.7 MB of JavaScript
---

In a private project of mine, the sign-in page has two fields and a button. It downloaded 1.72 MB of JavaScript.

Most of that was a chart library. There are no charts on a sign-in page.

## The code was already split

That was the confusing part. The charts were set up to load only on pages that use them. The build report looked right as well: a small main file of 141 KB, and a large separate file for charts.

The main file was small. It just couldn’t start without the large one.

When you split code, the build tool decides where shared pieces go. One of them was a helper of a few lines that both the charts and the main program used. It had to live somewhere, and the tool put it in the file with the charts.

So the first thing that the main file did was import one small function, and a megabyte of charts came along with it. With everything it needed at the start, the “141 KB” file was 824 KB.

## The number to look at

The build report lists single files. A visitor downloads a file, everything it imports, and everything those files import, and the report doesn’t add that up.

The fix was to keep the helper out of the file with the charts. After that the sign-in page loaded 536 KB, or 145 KB compressed. Its Lighthouse score on a phone went from 56 to 99. Part of that came from better compression and from hosting the fonts ourselves, so I can’t give the helper all the credit.

## What to check

- A lazy file loads later only if nothing needs it earlier. Open the network panel on a page where it shouldn’t appear.
- Start with the login page, because everyone has to go through it.
- Look at small shared helpers. The chart library was big, but the problem was a few lines that ended up in the same file.
