---
title: What a misaligned box cost
description: A vague task blocked a release. Two messages would have solved it, and an AI agent couldn’t.
date: 2026-07-13T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Teams, AI, CI]
cover: /og/what-a-misaligned-box-cost.png
coverAlt: What a misaligned box cost
---

I once got a high-priority task that said: wrongly positioned box. It was blocking a release.

I opened Figma, and more than one box looked off. I asked what the real problem was, and the answer was “I don’t know”. I read the code and found a few issues, without knowing which of them was mine. In the end I asked an AI agent to extend the grid and align everything properly. CI was failing on main too, so that had to be fixed as well.

A task like this ends with a fixed box and a release, so it looks like a success. But it cost more than anyone counted.

## Days of feedback

Opportunity cost is what you give up to do something else. Nobody sends you an invoice for it, so it’s easy to forget.

The release held finished work, including a banner that was meant to bring in sales. While it waited for a box, no customer saw any of it.

A few pixels can be fixed the day after a release. If you deploy continuously, nobody even has to choose. If you deploy rarely, every release becomes precious, so people polish it, and the next one comes even later.

## Five people’s afternoons

I was guessing what the problem was, and other people had to work with my guess. I write it and test it, another engineer reviews it, and then a tester, a designer and a product manager look at it. If the guess is wrong, we all do it again.

Two messages at the start would have settled it.

## Trust in main

The bigger problem that day wasn’t in the task at all. Main was failing before I touched anything, so every new branch started out broken. That should have been the high-priority task.

## Where the AI came in

The agent could move a box, but it couldn’t know which one, and neither could I.

I like working with these tools, and I now do two things before I open one. I settle the scope with a person. And I read enough of the code to have an opinion, because sometimes the fix is two lines, and typing them is faster than explaining them.

Reading the code also pays off later. The better I know a project, the better the context I can give the agent next time.

So when a task arrives with three words in it, I start with two questions:

- What exactly is wrong, and who can confirm it?
- What am I not doing while I do this?
