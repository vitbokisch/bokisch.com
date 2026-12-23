---
title: I stopped writing component stories by hand
description: This site’s component catalogue has almost a hundred stories, and most of them are generated. I’ve used the idea since 2019, and it has had one embarrassing bug.
date: 2026-05-19T10:00:00Z
updated: 2026-12-22T10:00:00Z
tags: [Vitus Labs, Design systems, Tooling]
cover: /og/stories-i-didnt-write.png
coverAlt: I stopped writing component stories by hand
---

If you build a design system, you usually keep a catalogue of its components. For every component someone writes stories: the small button, the large button, the red one, the disabled one.

Then someone adds an extra large button and forgets the story. Now the catalogue is out of date, and nobody knows.

In December 2019 I got tired of that and made the computer write them.

## The component already knows

In rocketstyle, my styling library, you define a component’s sizes and states as data. So the component can tell you what they are, and a story for “size” only has to ask:

```ts
const { dimensions } = Button.getStaticDimensions(theme)
const sizes = Object.keys(dimensions.size)
```

Render one button for each entry, and the story is done. Add an extra large size, and it shows up the next time you look.

The first version lived inside the library and had to put the component on a page just to read its settings. In July 2020 it became its own package, rocketstories. In April 2021 the component learned to answer without being rendered.

## The embarrassing bug

The point of generated stories is that they can’t disagree with the component. In May 2026 I found one that did.

In the catalogue, a component showed its dark colours in the light theme and its light colours in the dark theme. On real pages it was right. This is what I found in the generator:

```ts
isDark: mode === 'light',
isLight: mode === 'dark',
```

I had swapped them. The generator had a small copy of logic that the component also has, and the copy was wrong. Everything the generator asked the component was right. The one thing it worked out by itself was wrong, and a mistake like that ends up in many stories at once.

## What it doesn’t do

It shows one dimension at a time: all sizes, then all states. It won’t show you a large, red, disabled button, and combinations are where styles tend to break.

It also can’t know what a component is for. A dialog needs a title and some text before it makes sense, so somebody still has to write that story.

## Where it is now

Pyreon has a tool called Atlas that does the same thing. It reads a component’s source and works out the stories from that. The 29 components on this site give it almost a hundred stories. I wrote examples only for the few that show nothing without content.

It also checks every story: that it renders, that it can be used with a keyboard, that the text has enough contrast. People don’t open a catalogue every day, but they do notice a failed build.
