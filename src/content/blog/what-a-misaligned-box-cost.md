---
title: What a misaligned box cost
description: A task with a three-word description blocked a release. Two messages would have solved it, and an AI agent couldn’t.
date: 2026-07-13T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Teams, AI, CI]
cover: /og/what-a-misaligned-box-cost.png
coverAlt: What a misaligned box cost
---

I once got a high-priority task that said: wrongly positioned box. It was blocking a release.

I opened Figma, and more than one box looked off. I asked what the real problem was, and the answer was “I don’t know”. I read the code and found a few issues, without knowing which of them was mine. In the end I asked an AI agent to extend the grid and align everything properly. CI was failing on main too, so that had to be fixed as well.

A task like this ends with a fixed box and a release, so everyone remembers it as a success. This is what it cost.

## Days of feedback

Opportunity cost is what you give up in order to do something. It never arrives as an invoice, so hardly anyone counts it.

The release held finished work, including a banner that was meant to bring in sales. While it waited for a box, no customer saw any of it.

A few pixels can be fixed the day after a release. If you deploy continuously, nobody even has to choose. If you deploy rarely, every release becomes precious, so people polish it, and the next one comes even later.

## Five people’s afternoons

I was guessing what the problem was, and a guess travels through the whole chain. I write it and test it. Another engineer reviews it. Then a tester, a designer and a product manager look at it. If the guess is wrong, all of us do it again.

Two messages at the start would have settled it.

## Trust in main

The most serious problem that day wasn’t in the task. Main was red before I touched anything.

Every branch cut from a broken main starts out broken, and every green check on it means less. That was the real high priority, and it came up as a side note.

## Where the AI came in

The agent could move a box. It couldn’t know which box, and neither could I. No amount of tokens finds an answer that nobody has decided on yet.

I like working with these tools, and I now do two things before I open one. I settle the scope with a person. And I read enough of the code to have an opinion, because sometimes the fix is two lines, and typing them is faster than explaining them.

The reading adds up as well. The better I know a project, the better the context I can give the agent next time. Skip it for long enough and the fixes start to need fixes, in a codebase that nobody on the team can explain.

So when a task arrives with three words in it, I start with two questions:

- What exactly is wrong, and who can confirm it?
- What am I not doing while I do this?
