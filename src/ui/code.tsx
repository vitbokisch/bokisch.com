import type { VNodeChild } from '@pyreon/core'

import { el } from './base'
import { Copy } from './type'

const Frame = el
  .config({ name: 'CodeFrame' })
  .theme((t) => ({
    height: '100%',
    minWidth: 0,
    overflow: 'hidden',
    borderRadius: t.radius.card,
    border: '1px solid',
    borderColor: t.color.line,
    backgroundColor: t.color.well,
    boxShadow: t.effect.cardShadow,
    extendCss: `--inset: 24px; --code: ${t.text.code.fontSize}px;`,
  }))
  .variants((t) => ({
    /** Inside a panel that already has an edge. */
    bare: {
      border: 'none',
      borderRadius: 0,
      backgroundColor: 'transparent',
      boxShadow: 'none',
      extendCss: `--inset: ${t.layout.inset}; --code: clamp(13px, 1.05vw, 15px);`,
    },
  }))

const Bar = el.config({ name: 'CodeBar' }).theme((t) => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: t.spacing.s,
  paddingTop: 14,
  paddingBottom: 14,
  paddingLeft: 'var(--inset)',
  paddingRight: 'var(--inset)',
  borderBottom: '1px solid',
  borderColor: t.color.line,
}))

const Source = el.config({ name: 'CodeSource' }).theme((t) => ({
  minWidth: 0,
  extendCss: `& pre { margin: 0; padding: 24px var(--inset); overflow-x: auto; background: none !important; font-family: ${t.font.mono}; font-size: var(--code); line-height: ${t.text.code.lineHeight}; tab-size: 2; } & code { font: inherit; } & pre:focus-visible { outline: 2px solid ${t.color.accent}; outline-offset: -3px; } [data-theme='dark'] & .shiki, [data-theme='dark'] & .shiki span { color: var(--shiki-dark, inherit) !important; }`,
}))

interface CodeWindowProps {
  /** The file name in the bar. */
  file: string
  /** Highlighted HTML, from `virtual:snippet/…`. */
  html: string
  note?: VNodeChild
  variant?: 'bare'
}

/** A source file in a frame. */
export function CodeWindow(props: CodeWindowProps) {
  return (
    <Frame variant={props.variant}>
      <Bar>
        <Copy
          variant="mono"
          state="mist"
          tag="span"
        >
          {props.file}
        </Copy>
        {props.note ? (
          <Copy
            size="caption"
            state="fog"
            tag="span"
          >
            {props.note}
          </Copy>
        ) : null}
      </Bar>
      <Source dangerouslySetInnerHTML={{ __html: props.html }} />
    </Frame>
  )
}
