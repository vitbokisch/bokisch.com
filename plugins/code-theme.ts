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

/** Neutral, with blue for the language and one warm tone for text. Each colour is at least 4.5:1 on its background. */
export const codeLight = theme('site-light', 'light', {
  bg: '#FFFFFF',
  text: '#1B1E24',
  comment: '#5F6571',
  keyword: '#2438E8',
  string: '#8A4B12',
  call: '#101216',
  number: '#2438E8',
})

export const codeDark = theme('site-dark', 'dark', {
  bg: '#121417',
  text: '#D5D8DE',
  comment: '#9096A2',
  keyword: '#93A2FF',
  string: '#E5B98A',
  call: '#FFFFFF',
  number: '#93A2FF',
})
