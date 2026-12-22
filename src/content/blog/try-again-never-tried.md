---
title: A retry button that did nothing in Safari
description: It worked in Chrome and in the unit tests. In Safari it failed right away, without sending a request.
date: 2026-12-22T07:00:00Z
tags: [Testing, Web]
cover: /og/try-again-never-tried.png
coverAlt: A retry button that did nothing in Safari
---

Parts of a web app often load only when they are needed. If the connection drops at that moment, the part is missing. So I added a message and a “Try again” button, which imports the file again.

The unit tests made the import fail once and then work. They passed. I tried it in Chrome with the request blocked, and it recovered.

Then I ran the same thing in WebKit, the engine behind Safari. The button failed the moment I pressed it, and the network log showed no new request.

## The preload tag

I assumed that calling `import()` again makes a new request. It does, unless something else has already asked for the file.

Here that was the bundler. For a file that loads on demand, Vite also adds a preload tag, so that everything the file needs downloads in parallel:

```html
<link
  rel="modulepreload"
  href="/assets/chart-a1b2.js"
/>
```

When that preload fails, WebKit remembers the failure for the rest of the page’s life. Every later import of the same address fails straight away. Chrome asks the network again.

That also explained why another lazy part recovered fine in WebKit. It had no preload tag.

## The fix

Vite lets you choose what it preloads. I kept the stylesheets and dropped the scripts for anything loaded on demand:

```ts
export default defineConfig({
  build: {
    modulePreload: {
      resolveDependencies: (_file, deps, { hostType }) =>
        hostType === 'js' ? deps.filter((d) => d.endsWith('.css')) : deps,
    },
  },
})
```

It costs a little: scripts shared by a lazy part now start to download after it arrives, unless the page already has them. In this app it always did.

The fix was merged 78 minutes after the button. It could easily have taken months. Someone with a bad connection in Safari doesn’t report a bug like this, they just reload the page.

## The test

The new test runs in both engines. It drops the connection once, answers with a server error once, presses the button and counts the requests. There has to be exactly one more.

I count the requests because a mock can only tell me that my code tried again. It can’t tell me whether the browser sent anything.
