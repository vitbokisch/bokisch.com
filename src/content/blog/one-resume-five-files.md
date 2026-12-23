---
title: How this site makes my resume in five formats
description: The PDF, Word, Markdown, plain text and JSON files come from the same data as the web page. This is how it works and what went wrong.
date: 2026-12-22T14:00:00Z
tags: [Pyreon, Documents]
cover: /og/one-resume-five-files.png
coverAlt: How this site makes my resume in five formats
---

It’s easy to update your website, forget the PDF, and send someone a resume that is missing your last job.

So mine has only one source. A TypeScript file lists my roles, and the [resume page](/resume/) and all five downloads read from it. If I add a job, every format has it on the next build.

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

## What went wrong

I maintain this package, and using it for something real turned up eight problems:

- **PDF export failed under Node.** An import was missing its `.js` extension. Bun resolves that and Node doesn’t, and the error wrongly said that the PDF library wasn’t installed.
- **PDF list items are always 12 points.** There is no size option, which is too large for a dense resume.
- **The space under a paragraph is fixed at 8 points.** Two lines that belong together end up as far apart as two paragraphs.
- **Four page margins are read in an unusual order.** I wrote them as in CSS: top, right, bottom, left. The PDF renderer takes them as left, top, right, bottom, so my text ran further to the right than it should.
- **A divider is always 515 points wide.** That’s right for one page width and one pair of margins.
- **Links in the PDF are always underlined.** Their size can’t be changed either.
- **Word files name no typeface.** Word then opens them in Times New Roman.
- **Links ran together in Markdown.** Contacts that sit side by side in the PDF became one long word.

At first this site worked around them one at a time. Now it has its own PDF and Word renderers, a short file each. `registerRenderer` puts them in place of the built-in ones, and everything else still comes from the package. The fixes belong there too.

## Three pages, then one

The first version listed everything I’d done at every job. It came to three pages, and I wouldn’t have read it myself.

The downloads are now one page. Most roles get a line or two: what the company was and what came of my work. The oldest are only named. The full list stays on the web page, where scrolling costs nothing, and in the JSON file.

Most of the work was cutting text. I also changed the layout to save space: in the PDF, the jobs get a wide column, and skills and education a narrow one beside it.

## One tree wasn’t quite enough

I wanted a single layout for every format and ended up with two. The PDF gets the columns. Word, Markdown and plain text get ordinary headings and paragraphs, because that’s what those formats are good at.

The content is still shared. Only the arrangement differs. One test checks that every employer appears in every file, and another that the PDF is still one page.
