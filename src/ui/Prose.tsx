import { font, radius, type as t } from '~/theme/tokens'

import { el, type ModeFn, tone } from './bases'

/**
 * Reading styles for a post body: the plain elements that the markdown
 * pipeline prints. Shiki writes both themes into every token (`color` for
 * light, `--shiki-dark` for dark), so dark mode swaps to the second one.
 */
const css = (m: ModeFn): string => `
  font-family: ${font.sans};
  font-size: 18px;
  line-height: 1.68;
  overflow-wrap: break-word;

  & > :first-child, & > :first-child > :first-child { margin-top: 0; }
  & p, & ul, & ol { margin: 0 0 1.3em; }
  & ul, & ol { padding-left: 1.3em; }
  & li { margin-bottom: .5em; }
  & li::marker { color: ${tone(m, 'lineStrong')}; }
  & strong { font-weight: 600; }
  & a { color: inherit; font-weight: 500; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .22em; border-radius: 2px; }
  & a:hover { text-decoration-thickness: 2px; }
  & a:focus-visible, & pre:focus-visible, & button:focus-visible { outline: 3px solid ${tone(m, 'lamp')}; outline-offset: 3px; }

  & h2, & h3 { font-family: ${font.display}; font-weight: 600; text-wrap: balance; }
  & h2 { margin: 2em 0 .6em; font-size: 30px; line-height: 1.12; letter-spacing: -.025em; }
  & h3 { margin: 1.8em 0 .5em; font-size: 22px; line-height: 1.25; letter-spacing: -.015em; }
  & h2 a, & h3 a { color: inherit; font-weight: inherit; text-decoration: none; }

  & blockquote { margin: 1.8em 0; padding-left: 20px; border-left: 4px solid ${tone(m, 'lamp')}; }
  & blockquote > :last-child { margin-bottom: 0; }
  & hr { height: 1px; border: 0; margin: 3em 0; background: ${tone(m, 'line')}; }

  & table { display: block; max-width: 100%; overflow-x: auto; margin: 0 0 1.6em; border-collapse: collapse; font-size: 16px; line-height: 1.5; font-variant-numeric: tabular-nums; }
  & th, & td { padding: 10px 24px 10px 0; border-bottom: 1px solid ${tone(m, 'line')}; text-align: left; vertical-align: top; }
  & th { font-weight: 600; border-bottom-color: ${tone(m, 'lineStrong')}; }

  & :not(pre) > code { padding: .1em .35em; border-radius: 5px; background: ${tone(m, 'well')}; font-family: ${font.mono}; font-size: .84em; overflow-wrap: anywhere; }
  & .code-block { position: relative; margin: 1.7em 0; border-radius: ${radius.control}px; background: ${tone(m, 'well')}; overflow: hidden; }
  & .code-block__header { min-height: 32px; padding: 12px 96px 0 20px; font-size: 14px; line-height: 1.5; color: ${tone(m, 'fog')}; }
  & .code-block__gutter--empty { display: none; }
  & .code-block pre { margin: 0; padding: 20px; overflow-x: auto; background: transparent !important; font-family: ${font.mono}; font-size: ${t.code.fontSize}px; line-height: ${t.code.lineHeight}; tab-size: 2; }
  & .code-block pre code { padding: 0; background: none; font: inherit; }
  [data-theme='dark'] & .shiki, [data-theme='dark'] & .shiki span { color: var(--shiki-dark, inherit) !important; }
  & .code-block__copy { position: absolute; top: 8px; right: 8px; min-height: 32px; padding: 0 12px; border: 1px solid ${tone(m, 'lineStrong')}; border-radius: 7px; background: ${tone(m, 'well')}; color: inherit; font: 500 14px/1 ${font.sans}; cursor: pointer; }
  & .code-block__copy:hover { background: ${tone(m, 'ink')}; border-color: ${tone(m, 'ink')}; color: ${tone(m, 'bg')}; }
  html:not([data-copy]) & .code-block__copy { display: none; }
`

export const Prose = el
  .config({ name: 'Prose' })
  .attrs({ block: true, contentAlignX: 'block' })
  .theme((_t, m) => ({ display: 'block', minWidth: 0, extendCss: css(m) }))
