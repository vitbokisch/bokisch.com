import type { ThemeRegistrationRaw } from 'shiki'

interface Palette {
  bg: string
  text: string
  comment: string
  keyword: string
  string: string
  call: string
  number: string
}

const theme = (
  name: string,
  type: 'light' | 'dark',
  p: Palette,
): ThemeRegistrationRaw & Record<string, unknown> => ({
  name,
  type,
  colors: { 'editor.background': p.bg, 'editor.foreground': p.text },
  settings: [
    { settings: { foreground: p.text, background: p.bg } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: p.comment } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'keyword.operator.new', 'entity.name.tag'],
      settings: { foreground: p.keyword },
    },
    {
      scope: ['string', 'markup.inline.raw', 'entity.other.attribute-name'],
      settings: { foreground: p.string },
    },
    {
      scope: ['entity.name.function', 'support.function', 'entity.name.type', 'support.class'],
      settings: { foreground: p.call },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'support.constant'],
      settings: { foreground: p.number },
    },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: p.text } },
  ],
})

/** Code on the site's own surfaces, in the site's own hues. Every pair is at least 4.5:1. */
export const codeLight = theme('site-light', 'light', {
  bg: '#E1E8E4',
  text: '#0E201B',
  comment: '#4E6159',
  keyword: '#1F5C46',
  string: '#7A4B00',
  call: '#0F4C75',
  number: '#8A3A12',
})

export const codeDark = theme('site-dark', 'dark', {
  bg: '#091210',
  text: '#E8F0EC',
  comment: '#8DA198',
  keyword: '#7FD1AE',
  string: '#FFC24D',
  call: '#9CC9EC',
  number: '#F2A477',
})
