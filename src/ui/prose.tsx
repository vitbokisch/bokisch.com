import type { SiteTheme } from '~/theme/theme'

import { el } from './base'

/**
 * Reading styles for a post body: the plain elements that the markdown
 * pipeline prints. Shiki writes both themes into every token (`color` for
 * light, `--shiki-dark` for dark), so dark mode swaps to the second one.
 */
const elements = (t: SiteTheme): string => `
  overflow-wrap: break-word;

  & > :first-child, & > :first-child > :first-child { margin-top: 0; }
  & p, & ul, & ol { margin: 0 0 1.3em; }
  & ul, & ol { padding-left: 1.3em; }
  & li { margin-bottom: .5em; }
  & li::marker { color: ${t.color.accent}; }
  & strong { font-weight: 600; color: ${t.color.strong}; }
  & a { color: ${t.color.strong}; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1px; text-decoration-color: ${t.color.accent}; text-underline-offset: .28em; border-radius: 3px; }
  & a:hover { color: ${t.color.accent}; }
  & a:focus-visible, & pre:focus-visible, & button:focus-visible { outline: 2px solid ${t.color.accent}; outline-offset: 3px; }

  & h2, & h3 { color: ${t.color.strong}; font-weight: 500; text-wrap: balance; }
  & h2 { margin: 2em 0 .6em; font-size: 32px; line-height: 1.12; letter-spacing: -.035em; }
  & h3 { margin: 1.8em 0 .5em; font-size: 22px; line-height: 1.25; letter-spacing: -.02em; }
  & h2 a, & h3 a { color: inherit; font-weight: inherit; text-decoration: none; }

  & blockquote { margin: 1.8em 0; padding: 20px 24px; border: 1px solid ${t.color.line}; border-radius: 16px; background: ${t.color.accentSoft}; color: ${t.color.strong}; }
  & blockquote > :last-child { margin-bottom: 0; }
  & hr { height: 1px; border: 0; margin: 3em 0; background: ${t.color.line}; }

  & table { display: block; max-width: 100%; overflow-x: auto; margin: 0 0 1.6em; border-collapse: collapse; font-size: 16px; line-height: 1.5; font-variant-numeric: tabular-nums; }
  & th, & td { padding: 11px 28px 11px 0; border-bottom: 1px solid ${t.color.line}; text-align: left; vertical-align: top; }
  & th { font-weight: 500; color: ${t.color.fog}; }
  & td { color: ${t.color.strong}; }

  & :not(pre) > code { padding: .12em .38em; border-radius: 6px; border: 1px solid ${t.color.line}; background: ${t.color.raised}; font-family: ${t.font.mono}; font-size: .84em; overflow-wrap: anywhere; }
  & .code-block { position: relative; margin: 1.8em 0; border: 1px solid ${t.color.line}; border-radius: 18px; background: ${t.color.well}; overflow: hidden; }
  & .code-block__header { min-height: 50px; padding: 14px 96px 13px 22px; border-bottom: 1px solid ${t.color.line}; font-family: ${t.font.mono}; font-size: 13px; line-height: 1.7; color: ${t.color.fog}; }
  & .code-block:has(> .code-block__header--empty)::before { content: attr(data-lang); position: absolute; top: 14px; left: 22px; font: 13px/1.7 ${t.font.mono}; color: ${t.color.fog}; }
  & .code-block:is([data-lang='text'], [data-lang='']):has(> .code-block__header--empty)::before { content: 'output'; }
  & .code-block__gutter--empty { display: none; }
  & .code-block pre { margin: 0; padding: 20px 22px 22px; overflow-x: auto; background: transparent !important; font-family: ${t.font.mono}; font-size: ${t.text.code.fontSize}px; line-height: ${t.text.code.lineHeight}; tab-size: 2; }
  & .code-block pre code { padding: 0; border: 0; background: none; font: inherit; }
  [data-theme='dark'] & .shiki, [data-theme='dark'] & .shiki span { color: var(--shiki-dark, inherit) !important; }
  & .code-block__copy { position: absolute; top: 9px; right: 9px; min-height: 32px; padding: 0 13px; border: 1px solid ${t.color.line}; border-radius: 8px; background: ${t.color.raised}; color: ${t.color.mist}; font: 500 13px/1 ${t.font.sans}; cursor: pointer; }
  & .code-block__copy:hover { border-color: ${t.color.lineStrong}; color: ${t.color.strong}; }
  html:not([data-copy]) & .code-block__copy { display: none; }
`

/** A post body. */
export const Prose = el.config({ name: 'Prose' }).theme((t) => ({
  display: 'block',
  minWidth: 0,
  fontFamily: t.font.sans,
  fontSize: 18,
  lineHeight: 1.7,
  color: t.color.ink,
  extendCss: elements(t),
}))
