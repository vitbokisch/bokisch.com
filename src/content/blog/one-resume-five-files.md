---
title: One resume, five files
description: My resume downloads as PDF, Word, Markdown, plain text and JSON, all generated from the data behind the web page. How it works, and where it fought back.
date: 2026-12-22T11:00:00Z
tags: [Pyreon, Documents]
cover: /og/one-resume-five-files.png
coverAlt: One resume, five files
---

A resume goes stale in a predictable way. You update the website, forget the PDF, and send someone a file that is missing a job.

Mine now has one source. A TypeScript file lists my roles, and the [resume page](/resume/) and all five downloads read from it. If I add a job, every format has it on the next build.

## A document is a tree

`@pyreon/document` describes a document with a small set of building blocks: pages, headings, text, lists, rows and columns. You build the tree once and ask for a format:

```ts
import { Document, Heading, List, ListItem, Page, render } from '@pyreon/document'

const resume = Document({
  title: 'Resume',
  children: Page({
    children: [
      Heading({ level: 2, children: 'Experience' }),
      List({ children: points.map((p) => ListItem({ children: p })) }),
    ],
  }),
})

const pdf = await render(resume, 'pdf')
const word = await render(resume, 'docx')
const markdown = await render(resume, 'md')
```

A small Vite plugin does this during the build and writes the results next to the HTML. Nobody’s browser generates a PDF, and the download links are plain links to static files.

The fifth format, JSON, follows the [JSON Resume](https://jsonresume.org) schema instead of the document tree, because software reading a resume wants fields rather than headings.

## Where it fought back

I maintain this package, and using it for something real turned up four problems:

- **PDF export failed under Node.** An import was missing its `.js` extension. Bun resolves that and Node doesn’t, and the error said the PDF library wasn’t installed. It was.
- **PDF list items are always 12 points.** There is no size option, which is too large for a dense resume.
- **The space under a paragraph is fixed at 8 points.** Bullets end up as far apart as paragraphs.
- **A missing format is easy to ship.** Contact links that sat side by side in the PDF ran together into one long word in Markdown.

The first three are worked around on this site, with a comment at each spot. They belong in the package.

## One tree wasn’t quite enough

I wanted a single layout for every format and ended up with two. The PDF puts dates in a left column and packs the bullets tightly. Word, Markdown and plain text get ordinary headings and lists, because that’s what those formats are good at.

The content is still shared. Only the arrangement differs, and a test checks that every employer appears in every file.
