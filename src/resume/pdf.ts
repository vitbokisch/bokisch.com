import type { DocNode, DocumentRenderer, ResolvedStyles } from '@pyreon/document'
import type { Content, Style, TDocumentDefinitions } from 'pdfmake/interfaces'

/**
 * A PDF renderer for the resume, in place of the one in @pyreon/document
 * 0.59.0. That one ignores `styles` on a node, underlines every link, puts 8pt
 * under every paragraph and draws every divider 515pt wide. This one reads
 * `styles` and adds nothing of its own.
 */

const FAMILY = 'Resume'

/** CSS order (top, right, bottom, left) to pdfmake's (left, top, right, bottom). */
function sides(margin: ResolvedStyles['margin'] = 0): [number, number, number, number] {
  if (typeof margin === 'number') return [margin, margin, margin, margin]
  const [top, right, bottom = top, left = right] = margin
  return [left, top, right, bottom]
}

function textStyle(styles: ResolvedStyles = {}): Style {
  const { fontSize, fontWeight, color, letterSpacing, lineHeight, textAlign } = styles
  return {
    ...(fontSize === undefined ? {} : { fontSize }),
    ...(fontWeight === undefined ? {} : { bold: fontWeight !== 'normal' }),
    ...(color === undefined ? {} : { color }),
    ...(letterSpacing === undefined ? {} : { characterSpacing: letterSpacing }),
    ...(lineHeight === undefined ? {} : { lineHeight }),
    ...(textAlign === undefined ? {} : { alignment: textAlign }),
  }
}

const nodes = (parent: DocNode): DocNode[] => parent.children.filter((c) => typeof c !== 'string')

/** A paragraph, or a run inside one: text and links can sit in a text. */
const text = (node: DocNode): Content => ({
  // pdfmake drops the style of a run whose text is an array, so a string stays one.
  text: node.children.every((c) => typeof c === 'string')
    ? node.children.join('')
    : node.children.map((c) => (typeof c === 'string' ? c : text(c))),
  ...(node.type === 'link' ? { link: String(node.props['href']) } : {}),
  ...textStyle(node.styles),
})

function block(node: DocNode): Content {
  const margin = sides(node.styles?.margin)

  switch (node.type) {
    case 'text':
    case 'link':
      return { ...(text(node) as object), margin } as Content
    case 'row':
      return {
        columns: nodes(node).map((c) => ({
          width: (c.props['width'] as number | 'auto' | undefined) ?? '*',
          stack: nodes(c).map(block),
        })),
        columnGap: (node.props['gap'] as number | undefined) ?? 0,
        margin,
      }
    case 'divider':
      // With a width of 0 the round ends meet, and the line is a dot.
      return {
        canvas: [
          {
            type: 'line',
            x1: 0,
            y1: 0,
            x2: Number(node.styles?.width ?? 0),
            y2: 0,
            lineWidth: Number(node.props['thickness'] ?? 1),
            lineColor: String(node.props['color']),
            lineCap: node.styles?.width ? 'butt' : 'round',
          },
        ],
        margin,
      }
    default:
      throw new Error(`The resume's PDF renderer has no ${node.type}.`)
  }
}

export const pdfRenderer = (faces: { regular: string; bold: string }): DocumentRenderer => ({
  async render(document) {
    // pdfmake's own fonts are never loaded, so the import for them is not needed.
    const { default: pdfmake } = await import('pdfmake')
    const page = nodes(document)[0]
    if (!page) throw new Error('The resume has no page.')

    const { title, author, subject, keywords } = document.props as Record<string, string> & {
      keywords?: string[]
    }
    const definition: TDocumentDefinitions = {
      pageSize: 'A4',
      pageMargins: sides(page.props['margin'] as ResolvedStyles['margin']),
      info: { title, author, subject, keywords: keywords?.join(', ') },
      content: nodes(page).map(block),
      // Line heights as in CSS: a multiple of the font size.
      defaultStyle: { font: FAMILY, lineHeightMode: 'css' },
    }

    pdfmake.fonts = {
      [FAMILY]: {
        normal: faces.regular,
        bold: faces.bold,
        italics: faces.regular,
        bolditalics: faces.bold,
      },
    }
    return new Uint8Array(await pdfmake.createPdf(definition).getBuffer())
  },
})
