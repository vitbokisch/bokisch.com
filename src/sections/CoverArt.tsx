import type { VNodeChild } from '@pyreon/core'
import { For } from '@pyreon/core'

import { Copy, el, Numeral, txt } from '~/ui'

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
      <Numeral size="large">36</Numeral>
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

/** A number and what it counts. */
function Count(props: { value: string; unit: string }) {
  return (
    <>
      <Numeral size="large">{props.value}</Numeral>
      <Copy
        size="lede"
        state="fog"
        tag="span"
      >
        {props.unit}
      </Copy>
    </>
  )
}

/** Dots in rows. The ones in `on` carry the colour. */
function Dots(props: { count: number; perRow: number; on: (index: number) => boolean }) {
  const { count, perRow, on } = { ...props }
  const step = 280 / perRow
  const top = 60 - ((Math.ceil(count / perRow) - 1) * step) / 2

  return (
    <Plot
      viewBox="0 0 280 120"
      state="quiet"
    >
      <For
        each={Array.from({ length: count }, (_, i) => i)}
        by={(i) => i}
      >
        {(i) => (
          <rect
            x={(i % perRow) * step + step * 0.2}
            y={top + Math.floor(i / perRow) * step - step * 0.3}
            width={step * 0.6}
            height={step * 0.6}
            rx={step * 0.3}
            fill={on(i) ? 'var(--c-accent)' : 'currentColor'}
          />
        )}
      </For>
    </Plot>
  )
}

/** Bars that lie on top of each other. The last one carries the colour. */
function Bars(props: { widths: readonly number[] }) {
  const { widths } = { ...props }

  return (
    <Plot
      viewBox="0 0 280 120"
      state="quiet"
    >
      <For
        each={widths.map((width, i) => ({ width, i }))}
        by={(b) => b.i}
      >
        {(b) => (
          <rect
            x="0"
            y={60 - widths.length * 18 + b.i * 36 + 6}
            width={b.width}
            height="24"
            rx="6"
            fill={b.i === widths.length - 1 ? 'var(--c-accent)' : 'currentColor'}
          />
        )}
      </For>
    </Plot>
  )
}

/** Three measurements of the same thing. */
function Shrinking() {
  return (
    <>
      <Numeral state="past">44</Numeral>
      <Numeral state="past">25</Numeral>
      <Numeral size="large">11</Numeral>
    </>
  )
}

function Grew() {
  return (
    <>
      <Numeral
        size="large"
        state="past"
      >
        5
      </Numeral>
      <Copy
        size="lede"
        state="fog"
        tag="span"
      >
        to
      </Copy>
      <Count
        value="7"
        unit="KB"
      />
    </>
  )
}

/** Years of silence, and the day it ended. */
function Silence() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="strong"
    >
      <path d="M0 84H226C240 84 240 40 254 40" />
      <circle
        cx="262"
        cy="36"
        r="9"
      />
    </Plot>
  )
}

function Undefined() {
  return (
    <Numeral>
      <Mark>undefined</Mark>
    </Numeral>
  )
}

function EmptyList() {
  return (
    <Numeral size="large">
      <Mark>[ ]</Mark>
    </Numeral>
  )
}

/** A floppy disk, the old sign for “saved”. */
function Disk() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="strong"
    >
      <path d="M96 14H168L190 36V100A6 6 0 0 1 184 106H96A6 6 0 0 1 90 100V20A6 6 0 0 1 96 14ZM112 14V42H156V14" />
      <circle
        cx="140"
        cy="76"
        r="13"
      />
    </Plot>
  )
}

/** An arrow that goes round and never arrives. */
function Again() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="strong"
    >
      <path d="M182 40A46 46 0 1 0 186 66M184 14V42H156" />
      <circle
        cx="140"
        cy="60"
        r="8"
      />
    </Plot>
  )
}

/** A page of rules, one of them in the wrong place. */
function Rules() {
  return (
    <Plot
      viewBox="0 0 280 120"
      state="quiet"
    >
      <path d="M40 20H128M40 40H112M40 60H132M40 80H98M40 100H122" />
      <rect
        x="176"
        y="54"
        width="72"
        height="12"
        rx="6"
        fill="var(--c-accent)"
      />
    </Plot>
  )
}

/** One drawing per post. A post without one gets the site's mark. */
export const ART: Record<string, () => VNodeChild> = {
  '44-times-faster-then-11': Shrinking,
  'a-plain-div-lost-to-my-css-library': () => (
    <Count
      value="0"
      unit="renders"
    />
  ),
  'code-was-never-the-expensive-part': Months,
  'eight-lines-of-gitignore': Lines,
  'fewer-reasons-to-talk': Apart,
  'my-5-kb-css-engine-weighs-7': Grew,
  'my-test-saved-the-file': Disk,
  // The nine who got a place of their own.
  'nineteen-people-nine-places': () => (
    <Dots
      count={19}
      perRow={10}
      on={(i) => i < 9}
    />
  ),
  'one-resume-five-files': Files,
  'rebuilding-this-site': Weight,
  'seven-years-before-i-told-anyone': Silence,
  // Every component story on this site, and the few written by hand.
  'stories-i-didnt-write': () => (
    <Dots
      count={100}
      perRow={20}
      on={(i) => i > 89}
    />
  ),
  'tests-that-never-touched-the-timer': () => (
    <Count
      value="862"
      unit="passed"
    />
  ),
  'the-examples-didnt-run': Undefined,
  'the-leak-was-in-the-leak-detector': Step,
  // 39 releases, and the one that worked again.
  'the-linter-that-said-nothing': () => (
    <Dots
      count={40}
      perRow={10}
      on={(i) => i === 39}
    />
  ),
  'the-login-page-that-downloaded-the-charts': () => <Bars widths={[280, 88]} />,
  // 596 nanoseconds of throwing, and 35 of work.
  'the-loss-that-was-a-typeerror': () => <Bars widths={[280, 17]} />,
  'the-mock-agreed-with-the-bug': EmptyList,
  'the-rate-limit-nobody-logged': () => (
    <Count
      value="429"
      unit="not logged"
    />
  ),
  'the-rule-my-agents-never-read': Rules,
  'the-same-button-twice': Buttons,
  'try-again-never-tried': Again,
  'two-compilers-agreed': Agree,
  'what-a-misaligned-box-cost': Box,
}
