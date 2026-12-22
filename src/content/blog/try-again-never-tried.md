---
title: The “Try again” button that never tried
description: It worked in Chrome and in every unit test. In Safari it failed at once, without sending a single request.
date: 2026-12-22T07:00:00Z
tags: [Testing, Web]
cover: /og/try-again-never-tried.png
coverAlt: The “Try again” button that never tried
---

Parts of a web app often load only when they are needed. If the connection drops at that moment, the part is missing. So I added a message and a “Try again” button, which imports the file again.

The unit tests made the import fail once and then work. They passed. I tried it in Chrome with the request blocked, and it recovered.

Then I ran the same thing in WebKit, the engine behind Safari. The button failed the moment I pressed it, and the network log showed no new request.

## Who asked first

I assumed that calling `import()` again makes a new request. It would have, if nobody else had asked for the file before.

The bundler had. For a file that loads on demand, Vite also adds a preload tag, so that everything the file needs downloads in parallel:

```html
<link
  rel="modulepreload"
  href="/assets/chart-a1b2.js"
/>
```

When that preload fails, WebKit remembers the failure for the rest of the page’s life. Every later import of the same address fails straight away. Chrome asks the network again.

That also explained something odd. A second lazy part recovered fine in WebKit. It had no preload tag.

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

The fix was merged 78 minutes after the button. It could easily have been months, because someone with a bad connection in Safari doesn’t file a report. They reload the page.

## The test that stays

The new test runs in both engines. It drops the connection once, answers with a server error once, presses the button and counts the requests. There has to be exactly one more.

Counting is the useful part. A mock can tell me that my code asks again. Only a browser can tell me whether anything goes out.
