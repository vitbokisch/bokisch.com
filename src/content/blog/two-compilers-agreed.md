---
title: Two compilers agreed, and both were wrong
description: Pyreon has the same compiler twice, in JavaScript and in Rust, and tests that compare their output. This is what those tests could never see.
date: 2026-12-22T16:00:00Z
tags: [Pyreon, Compilers, Testing]
cover: /og/two-compilers-agreed.png
coverAlt: Two compilers agreed, and both were wrong
---

Pyreon’s compiler exists twice. The original is JavaScript. In April 2026 [a second one in Rust](https://github.com/pyreon/pyreon/pull/274) arrived, 3.7 to 8.2 times faster depending on the file, and it is the one your build uses when a binary exists for your platform. The JavaScript one is the fallback.

Two implementations of the same thing need a rule, and ours is strict: the output has to be identical, byte for byte. That gives you a test for free. Compile the same input with both and compare the strings.

By June the suite reported zero differences. In July, a counter was broken.

## The counter

This is the first component anyone writes:

```tsx
const count = signal(0)

<button onClick={() => count.set(count + 1)}>{count}</button>
```

Pyreon’s compiler turns `count + 1` into `count() + 1`, so you add to the value instead of the function that reads it. The Rust version didn’t look inside event handlers. It left the expression alone, JavaScript added 1 to a function, and the counter’s new value was the function’s own source code followed by a 1.

The comparison suite had 386 tests, and none of them contained this. People write tests for the cases they thought about, and the author of a compiler thinks about the hard ones.

## A machine with no taste

What found it was [a fuzzer](https://github.com/pyreon/pyreon/pull/1980), a program that writes random valid components and runs each one through both compilers. It has no idea which inputs are interesting, so it tries the obvious ones too.

It turned up four families of bugs. The most useful one was a bug the comparison could never have caught:

```tsx
items.map((item) => <li title={sig ? 'a' : 'b'}>{item}</li>)
```

Here `sig` is a signal, which is a function, and a function is always truthy. The title was stuck on `a` for good. Both compilers made the same mistake, so their output was identical and the test was green.

Comparing two implementations tells you they agree. It doesn’t tell you they’re right. For that, something has to run the result: mount it, change the signal and look at the page.

## Agreement has more holes

In October [four more differences](https://github.com/pyreon/pyreon/pull/3930) turned up. While fixing them, the fuzzer learned to parse what the compilers produce, and that exposed one more case where both of them wrote the same invalid JavaScript.

In December one common cause went away. The Rust compiler had a list of the kinds of code it looked inside, and anything missing from the list was skipped without a word. There were 68 such places. [It now visits everything by default](https://github.com/pyreon/pyreon/pull/5113) and lists the exceptions instead.

The same change added a comparison on real code: 2,706 files, each compiled for the browser and for the server, with no differences. That is a good number. After this year I read it as “they agree”.

## If you have two of something

An old service and its rewrite, a client and a server that both validate, a fast path and a slow path:

1. Compare them, because it’s cheap and finds a lot.
2. Generate the inputs, because you’ll only write down the ones you thought of.
3. Check some results against reality, because two copies of a mistake look like proof.
