import type { DocNode, DocumentRenderer } from '@pyreon/document'
import type { FileChild, IParagraphOptions, ParagraphChild } from 'docx'

import { color } from '../theme/tokens.ts'

/**
 * A Word renderer for the resume, in place of the one in @pyreon/document
 * 0.59.0, which sets no typeface, so Word falls back to Times. The headings are
 * Word's own heading styles, so its outline works and the look can be changed
 * in one place.
 */

/** On every machine that opens a .docx, so the page breaks fall where they should. */
const FONT = 'Arial'
const BODY = 'ResumeText'

const hex = (value: string) => value.replace('#', '').toUpperCase()
const INK = hex(color.strong.light)
const MIST = hex(color.mist.light)
const FOG = hex(color.fog.light)
const LINE = hex(color.line.light)

/** Word counts text in half points and distances in twentieths of a point. */
const half = (points: number) => Math.round(points * 2)
const twip = (points: number) => Math.round(points * 20)

const SIDE = 41
const WIDTH = 595.28 - 2 * SIDE
/** The first column of a table: a label or years. */
const LABEL = 103

const nodes = (parent: DocNode): DocNode[] => parent.children.filter((c) => typeof c !== 'string')
const plain = (node: DocNode): string =>
  node.children.map((c) => (typeof c === 'string' ? c : plain(c))).join('')

export const wordRenderer: DocumentRenderer = {
  async render(document) {
    const docx = await import('docx')
    const page = nodes(document)[0]
    if (!page) throw new Error('The resume has no page.')

    const text = (value: string, look: { bold?: boolean; color?: string; size?: number } = {}) =>
      new docx.TextRun({
        text: value,
        ...(look.bold === undefined ? {} : { bold: look.bold }),
        ...(look.color ? { color: look.color } : {}),
        ...(look.size ? { size: half(look.size) } : {}),
      })
    const tab = () => new docx.TextRun({ children: [new docx.Tab()] })

    const spacing = (before: number, after: number, line = 11.2) => ({
      before: twip(before),
      after: twip(after),
      line: twip(line),
      lineRule: docx.LineRuleType.EXACT,
    })

    const heading = (node: DocNode): IParagraphOptions => {
      const [title = '', years] = plain(node).split('\t')
      const level = Number(node.props['level'])
      return {
        heading: ([1, 2, 3] as const).map((n) => docx.HeadingLevel[`HEADING_${n}`])[level - 1]!,
        children: years
          ? [text(title), tab(), text(years, { bold: false, color: FOG, size: 8.5 })]
          : [text(title)],
        ...(years ? { tabStops: [{ type: docx.TabStopType.RIGHT, position: twip(WIDTH) }] } : {}),
      }
    }

    const paragraph = (node: DocNode): IParagraphOptions => {
      if (node.props['bold']) {
        return {
          style: BODY,
          children: [text(plain(node), { size: 11.5 })],
          spacing: spacing(1, 6, 15),
        }
      }
      const links = node.children.some((c) => typeof c !== 'string')
      return {
        style: BODY,
        ...(links ? { spacing: spacing(0, 9) } : {}),
        children: node.children.map((c): ParagraphChild =>
          typeof c === 'string'
            ? text(c)
            : new docx.ExternalHyperlink({
                link: String(c.props['href']),
                children: [text(plain(c), { color: INK })],
              }),
        ),
      }
    }

    const none = { style: docx.BorderStyle.NONE, size: 0, color: 'auto' }
    /** Two columns without lines. Every viewer sets a table the same way, and tab stops it may not. */
    const table = (node: DocNode): FileChild =>
      new docx.Table({
        layout: docx.TableLayoutType.FIXED,
        columnWidths: [twip(LABEL), twip(WIDTH - LABEL)],
        width: { size: twip(WIDTH), type: docx.WidthType.DXA },
        margins: { left: 0, right: 0 },
        borders: {
          top: none,
          right: none,
          bottom: none,
          left: none,
          insideHorizontal: none,
          insideVertical: none,
        },
        rows: nodes(node).map(
          (row) =>
            new docx.TableRow({
              children: nodes(row).map(
                (cell, i) =>
                  new docx.TableCell({
                    width: {
                      size: twip(i === 0 ? LABEL : WIDTH - LABEL),
                      type: docx.WidthType.DXA,
                    },
                    children: [
                      new docx.Paragraph({
                        style: BODY,
                        children: [text(plain(cell), i === 0 ? { color: INK } : {})],
                        spacing: spacing(0, 0.6),
                      }),
                    ],
                  }),
              ),
            }),
        ),
      })

    const { title, author, subject, keywords } = document.props as Record<string, string> & {
      keywords?: string[]
    }
    const file = new docx.Document({
      title: title ?? '',
      creator: author ?? '',
      subject: subject ?? '',
      keywords: keywords?.join(', ') ?? '',
      styles: {
        default: {
          document: { run: { font: FONT, language: { value: 'en-US' } } },
          heading1: {
            run: { font: FONT, size: half(28), bold: true, color: INK, characterSpacing: -14 },
            paragraph: { spacing: spacing(0, 0, 32) },
          },
          heading2: {
            run: { font: FONT, size: half(10), bold: true, color: INK },
            paragraph: {
              spacing: spacing(8, 2.5, 13),
              keepNext: true,
              border: {
                top: { style: docx.BorderStyle.SINGLE, size: 4, space: 4, color: LINE },
              },
            },
          },
          heading3: {
            run: { font: FONT, size: half(9), bold: true, color: INK },
            paragraph: { spacing: spacing(3.6, 0.4), keepNext: true },
          },
        },
        // A named style, because Quick Look and some mail previews skip the defaults.
        paragraphStyles: [
          {
            id: BODY,
            name: 'Resume text',
            quickFormat: true,
            run: { font: FONT, size: half(8.5), color: MIST },
            paragraph: { spacing: spacing(0, 0) },
          },
        ],
      },
      sections: [
        {
          properties: {
            page: {
              size: { width: twip(595.28), height: twip(841.89) },
              margin: { top: twip(34), right: twip(SIDE), bottom: twip(24), left: twip(SIDE) },
            },
          },
          children: [
            ...nodes(page).map((n) =>
              n.type === 'section'
                ? table(n)
                : new docx.Paragraph(n.type === 'heading' ? heading(n) : paragraph(n)),
            ),
            // Word wants a paragraph after a table that ends the document.
            new docx.Paragraph({ children: [], spacing: spacing(0, 0, 1) }),
          ],
        },
      ],
    })

    return new Uint8Array(await docx.Packer.toArrayBuffer(file))
  },
}
