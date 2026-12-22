---
title: The same button in React and in Pyreon
description: Rocketstyle started as a React library in Vitus Labs and now also exists in Pyreon. What carried over, what changed, and why I keep both.
date: 2026-12-22T10:00:00Z
tags: [Pyreon, Vitus Labs, Design systems]
cover: /og/the-same-button-twice.png
coverAlt: The same button in React and in Pyreon
---

Some of the packages I maintain exist twice. There is a `rocketstyle` in Vitus Labs, for React, and a `rocketstyle` in Pyreon. The same goes for `styler`, `elements`, `kinetic` and a few more.

The idea turned out not to depend on the framework it was written for.

## The idea

A button has a state (primary, danger), a size (small, large) and sometimes a variant (outlined). Written as conditions in one component, those multiply. Three states and three sizes are nine combinations, and each new option touches all of them.

Rocketstyle treats each of these as a separate dimension. You describe a dimension once, and the library composes them:

```tsx
const Button = rocketstyle()({ name: 'Button', component: Element })
  .attrs({ tag: 'button' })
  .theme({ fontSize: 16, borderRadius: 10 })
  .states({
    primary: { backgroundColor: '#10271F', color: '#fff' },
    danger: { backgroundColor: '#A3241B', color: '#fff' },
  })
  .sizes({
    small: { fontSize: 14 },
    large: { fontSize: 18 },
  })
```

```tsx
<Button
  state="danger"
  size="large"
>
  Delete
</Button>
```

That code is the same in both libraries, apart from the import. A design system written against one reads naturally to anyone who knows the other.

## What changed

**When it runs.** A React component runs again when its state or its parent changes, so the React version caches computed themes to keep those runs cheap. A Pyreon component runs once. Changing `state` later updates the class on that element, and the component doesn’t run again.

**How dark mode switches.** In both, a style can depend on the mode. Pyreon can also compile each light and dark pair into one CSS custom property. Switching the theme is then a single attribute on `<html>`:

```ts
import { init } from '@pyreon/ui-core'

init({ cssVariables: { attribute: 'data-theme' } })
```

This site is built on the same idea: its theme names CSS variables instead of colours. One prerendered page serves both modes, and the toggle in the header flips that attribute.

## Why I keep both

Vitus Labs is where the ideas were tested, in React design systems running in production. Teams use React for good reasons, and nobody should rewrite an app to get a nicer button.

Pyreon is where I get to ask what those same ideas look like when the framework underneath them never re-renders.

If you want to try either, start with the [Vitus Labs docs](https://vitus-labs.com/docs/rocketstyle) or the [Pyreon docs](https://pyreon.dev/docs/rocketstyle).
