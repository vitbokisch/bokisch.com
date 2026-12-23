import type { ThemeRegistrationRaw } from 'shiki'

/** One colour per kind of word. `tests/design-system.test.ts` checks each of them on `bg`. */
export interface CodePalette {
  bg: string
  /** Variables, and anything not listed below. */
  text: string
  /** Brackets, commas and operators, so that the words come first. */
  quiet: string
  comment: string
  /** `const`, `return`, `import`. */
  keyword: string
  string: string
  /** What is called, and HTML elements. */
  call: string
  /** Types, classes and components. */
  type: string
  /** Numbers, `true`, `null`, and attribute names. */
  value: string
  /** `user.name`, `{ name: … }`. */
  property: string
}

const theme = (
  name: string,
  type: 'light' | 'dark',
  p: CodePalette,
): ThemeRegistrationRaw & Record<string, unknown> => {
  const paint = (foreground: string, scope: string[], fontStyle?: string) => ({
    scope,
    settings: fontStyle === undefined ? { foreground } : { foreground, fontStyle },
  })

  return {
    name,
    type,
    colors: { 'editor.background': p.bg, 'editor.foreground': p.text },
    settings: [
      { settings: { foreground: p.text, background: p.bg } },
      paint(p.quiet, ['punctuation', 'keyword.operator', 'meta.brace']),
      paint(p.comment, ['comment', 'punctuation.definition.comment'], 'italic'),
      paint(p.keyword, [
        'keyword',
        'storage',
        'keyword.operator.new',
        'keyword.operator.expression',
        'variable.language',
        'punctuation.definition.template-expression',
        'markup.heading',
      ]),
      paint(p.string, ['string', 'punctuation.definition.string', 'markup.inline.raw']),
      paint(p.call, [
        'entity.name.function',
        'support.function',
        'entity.name.command',
        'entity.name.tag',
      ]),
      paint(p.type, [
        'entity.name.type',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
      ]),
      paint(p.value, [
        'constant',
        'constant.character.escape',
        'support.constant',
        'entity.other.attribute-name',
      ]),
      paint(p.property, [
        'variable.other.property',
        'variable.other.object.property',
        'meta.object-literal.key',
        'support.type.property-name',
        'support.variable.property',
      ]),
    ],
  }
}

export const lightPalette: CodePalette = {
  bg: '#FBFBFC',
  text: '#1B1E22',
  quiet: '#646B76',
  comment: '#666D78',
  keyword: '#9C4221',
  string: '#0F6B6B',
  call: '#1F55B5',
  type: '#6D3FA8',
  value: '#8A5A00',
  property: '#3B4F6B',
}

export const darkPalette: CodePalette = {
  bg: '#101215',
  text: '#E3E5E9',
  quiet: '#939BA7',
  comment: '#87909C',
  keyword: '#F2A98A',
  string: '#8FD6C8',
  call: '#8FBBFF',
  type: '#CBB4FF',
  value: '#EBC988',
  property: '#BACBE0',
}

export const codeLight = theme('site-light', 'light', lightPalette)
export const codeDark = theme('site-dark', 'dark', darkPalette)
