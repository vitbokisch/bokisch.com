import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'

import { Copy, el, Glyph, Numeral, txt } from '~/ui'

const Frame = el
  .config({ name: 'Cover' })
  .attrs({ 'aria-hidden': 'true' } as Record<string, unknown>)
  .theme((t) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: t.spacing.s,
    height: { xs: 220, lg: 248 },
    borderRadius: t.radius.card,
    backgroundColor: t.color.raised,
    overflow: 'hidden',
  }))

const Sheet = el
  .config({ name: 'Sheet' })
  .theme((t) => ({
    display: 'grid',
    width: 66,
    height: 86,
    borderRadius: 10,
    border: '1px solid',
    borderColor: t.color.lineStrong,
    backgroundColor: t.color.surface,
    extendCss:
      'flex: none; align-self: center; align-content: end; justify-items: center; padding-bottom: 10px; margin-inline: -9px; &:nth-of-type(1) { transform: rotate(-12deg) translateY(14px); } &:nth-of-type(2) { transform: rotate(-6deg) translateY(4px); } &:nth-of-type(4) { transform: rotate(6deg) translateY(4px); } &:nth-of-type(5) { transform: rotate(12deg) translateY(14px); }',
  }))
  .states((t) => ({ picked: { borderColor: t.color.accent, zIndex: 1 } }))

const Plot = el
  .config({ name: 'Plot' })
  .attrs<{ viewBox?: string }>({ tag: 'svg' as 'div' })
  .theme((t) => ({
    display: 'block',
    width: 280,
    height: 120,
    extendCss: `flex: none; align-self: center; overflow: visible; & path { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } & circle { fill: ${t.color.accent}; }`,
  }))
  .sizes({ small: { width: 84 } })
  .states((t) => ({ strong: { color: t.color.strong }, quiet: { color: t.color.lineStrong } }))

/** The one mark in a cover that carries the colour. */
const Mark = txt
  .config({ name: 'CoverMark' })
  .attrs({ tag: 'span' })
  .theme((t) => ({ color: t.color.accent }))

const FILES = ['docx', 'md', 'pdf', 'txt', 'json']

function Files() {
  return (
    <For
      each={FILES}
      by={(f) => f}
    >
      {(f) => (
        <Sheet state={f === 'pdf' ? 'picked' : undefined}>
          <Copy
            variant="mono"
            state={f === 'pdf' ? 'strong' : 'mist'}
            tag="span"
          >
            .{f}
          </Copy>
        </Sheet>
      )}
    </For>
  )
}

function Weight() {
  return (
    <>
      <Numeral
        size="large"
        state="past"
      >
        99
      </Numeral>
      <Copy
        size="lede"
        state="fog"
        tag="span"
      >
        to
      </Copy>
      <Numeral size="large">37</Numeral>
    </>
  )
}

function Buttons() {
  return (
    <>
      <span class="btn btn--primary btn--large">React</span>
      <span class="btn btn--accent btn--large">Pyreon</span>
    </>
  )
}

/** The fifteen heap samples from the post: flat, one step, flat. */
function Step() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="strong"
    >
      <path d="M0 104 20 102 40 100 60 100 80 101 100 101 120 100 140 100 160 22 180 23 200 22 220 22 240 22 260 20 280 18" />
      <circle
        cx="160"
        cy="22"
        r="6"
      />
    </Plot>
  )
}

function Agree() {
  return (
    <>
      <Numeral>JS</Numeral>
      <Numeral size="large">
        <Mark>=</Mark>
      </Numeral>
      <Numeral>Rust</Numeral>
    </>
  )
}

/** Eight deleted lines and what they weighed. */
function Lines() {
  return (
    <>
      <Plot
        viewBox="0 0 84 120"
        size="small"
        state="quiet"
      >
        <path d="M0 11H36M0 25H42M0 39H76M0 53H80M0 67H82M0 81H56M0 95H78M0 109H4" />
      </Plot>
      <Numeral size="large">861</Numeral>
      <Copy
        size="lede"
        state="fog"
        tag="span"
      >
        MB
      </Copy>
    </>
  )
}

/** Eighteen months, three of them spent on code. */
function Months() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="quiet"
    >
      <For
        each={Array.from({ length: 18 }, (_, i) => i)}
        by={(i) => i}
      >
        {(i) => (
          <rect
            x={i * 16}
            y={i < 3 ? 16 : 36}
            width="8"
            height={i < 3 ? 88 : 48}
            rx="4"
            fill={i < 3 ? 'var(--c-accent)' : 'currentColor'}
          />
        )}
      </For>
    </Plot>
  )
}

/** Two people, and less and less between them. */
function Apart() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="strong"
    >
      <path
        d="M66 60H214"
        stroke-dasharray="1 14"
      />
      <path d="M52 60A22 22 0 1 1 8 60A22 22 0 1 1 52 60" />
      <circle
        cx="250"
        cy="60"
        r="23"
      />
    </Plot>
  )
}

/** A grid with one box out of line. */
function Box() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="quiet"
    >
      <For
        each={[0, 1, 2, 3, 5, 6, 7]}
        by={(i) => i}
      >
        {(i) => (
          <rect
            x={50 + (i % 4) * 48}
            y={i < 4 ? 14 : 62}
            width="38"
            height="38"
            rx="8"
            fill="currentColor"
          />
        )}
      </For>
      <rect
        x="38"
        y="70"
        width="38"
        height="38"
        rx="8"
        fill="var(--c-accent)"
      />
    </Plot>
  )
}

/** One drawing per post. A post without one gets the site's mark. */
const ART: Record<string, () => VNodeChild> = {
  'code-was-never-the-expensive-part': Months,
  'fewer-reasons-to-talk': Apart,
  'what-a-misaligned-box-cost': Box,
  'the-leak-was-in-the-leak-detector': Step,
  'two-compilers-agreed': Agree,
  'eight-lines-of-gitignore': Lines,
  'rebuilding-this-site': Weight,
  'one-resume-five-files': Files,
  'the-same-button-twice': Buttons,
}

function Fallback() {
  return (
    <Glyph
      name="site"
      size="large"
    />
  )
}

/** The picture at the top of a post's card, drawn with the kit. */
export function Cover(props: { href: string }) {
  const Art = ART[props.href.split('/').at(-2) ?? ''] ?? Fallback

  return (
    <Frame>
      <Art />
    </Frame>
  )
}
