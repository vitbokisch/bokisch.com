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

I maintain this package, and using it for something real turned up six problems:

- **PDF export failed under Node.** An import was missing its `.js` extension. Bun resolves that and Node doesn’t, and the error said the PDF library wasn’t installed. It was.
- **PDF list items are always 12 points.** There is no size option, which is too large for a dense resume.
- **The space under a paragraph is fixed at 8 points.** Two lines that belong together end up as far apart as two paragraphs.
- **Four page margins are read in an unusual order.** I wrote them as in CSS: top, right, bottom, left. The PDF renderer takes them as left, top, right, bottom, so my text ran further to the right than it should.
- **A divider is always 515 points wide.** That’s right for one page width and one pair of margins.
- **A missing format is easy to ship.** Contact links that sat side by side in the PDF ran together into one long word in Markdown.

This site works around the first five, with a comment at each spot. The fixes belong in the package.

## Three pages, then one

The first version listed everything I’d done at every job. It came to three pages, and it was complete and tiring.

The downloads are now one page. Most roles get a line or two: what the company was and what came of my work. The oldest are only named. The full list stays on the web page, where scrolling costs nothing, and in the JSON file.

Getting there was mostly writing. The layout only had to stop wasting space: dates, roles and results sit in three columns, and the contacts moved up beside my name.

## One tree wasn’t quite enough

I wanted a single layout for every format and ended up with two. The PDF gets the columns. Word, Markdown and plain text get ordinary headings and paragraphs, because that’s what those formats are good at.

The content is still shared. Only the arrangement differs. One test checks that every employer appears in every file, and another that the PDF is still one page.
