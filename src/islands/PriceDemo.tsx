import { For, onMount } from '@pyreon/core'
import { computed, signal } from '@pyreon/reactivity'

import { PriceRow, type Quote } from './PriceRow'

const START: readonly [string, number][] = [
  ['Flat white', 89],
  ['Espresso', 65],
  ['Filter coffee', 79],
  ['Matcha latte', 119],
  ['Cold brew', 95],
  ['Hot chocolate', 99],
]

/** Two changes a second in each row: easy to follow, and under the three flashes a second that can harm. */
const PER_SECOND = 12

/** The order rows change in, so it does not read as a sweep down the table. */
const TURNS = [0, 3, 5, 1, 4, 2]

const number = new Intl.NumberFormat('en')

function Stat(props: { label: string; value: number }) {
  return (
    <div>
      <dt>{props.label}</dt>
      <dd>{number.format(props.value)}</dd>
    </div>
  )
}

/** The six prices, and a way to change them one at a time. */
function createMarket() {
  const quotes: Quote[] = START.map(([name, price]) => ({ name, price: signal(price), runs: 0 }))
  const changes = signal(0)
  let turn = 0

  const change = () => {
    const row = TURNS[turn++ % TURNS.length] as number
    const { price } = quotes[row] as Quote
    const [, base] = START[row] as [string, number]
    const step = (0.05 + Math.random() * 2) * (Math.random() < 0.5 ? -1 : 1)
    // Turn back at 20% either side of the starting price.
    const next =
      Math.abs(price.peek() + step - base) > base * 0.2 ? price.peek() - step : price.peek() + step
    price.set(next)
    changes.update((n) => n + 1)
  }

  return { quotes, changes, change }
}

/** Count the text nodes written under `root`, as the browser reports them, and flash each one. */
function watchWrites(root: Node, onWrite: (count: number) => void) {
  // pyreon-lint-disable-next-line pyreon/no-window-in-ssr -- called from onMount
  const observer = new MutationObserver((records) => {
    onWrite(records.length)

    for (const { target } of records) {
      target.parentElement?.animate(
        [{ color: 'var(--c-ember)', boxShadow: 'inset 0 -2px 0 var(--c-ember)' }, {}],
        { duration: 450, easing: 'ease-out' },
      )
    }
  })
  observer.observe(root, { characterData: true, childList: true, subtree: true })

  return () => observer.disconnect()
}

/** Six rows, six signals, and the numbers that show what an update costs. */
export default function PriceDemo() {
  const { quotes, changes, change } = createMarket()
  const running = signal(false)
  const writes = signal(0)
  // Counted again after every change; at least 1, because the server reads it before the rows exist.
  const runs = computed(() => (changes(), Math.max(1, ...quotes.map((q) => q.runs))))
  let table: HTMLElement | null = null

  onMount(() => {
    const unwatch = table ? watchWrites(table, (n) => writes.update((all) => all + n)) : undefined
    // One timer that only works while running, and never in a background tab.
    const timer = setInterval(() => {
      if (running.peek() && !document.hidden) change()
    }, 1000 / PER_SECOND)

    return () => {
      clearInterval(timer)
      unwatch?.()
    }
  })

  return (
    <div class="demo">
      <table
        class="demo__table"
        ref={(el: HTMLElement | null) => {
          table = el
        }}
      >
        <caption class="sr-only">
          Coffee prices in Czech crowns, changed by the buttons below
        </caption>
        <tbody>
          <For
            each={quotes}
            by={(q) => q.name}
          >
            {(q) => <PriceRow quote={q} />}
          </For>
        </tbody>
      </table>
      <dl class="demo__stats">
        <Stat
          label="Prices changed"
          value={changes()}
        />
        <Stat
          label="DOM nodes written"
          value={writes()}
        />
        <Stat
          label="Runs of each row"
          value={runs()}
        />
      </dl>
      <div class="demo__actions">
        <button
          type="button"
          class="btn btn--primary"
          onClick={() => running.update((on) => !on)}
        >
          {running() ? 'Stop' : `Change ${PER_SECOND} a second`}
        </button>
        <button
          type="button"
          class="btn btn--outline"
          onClick={change}
        >
          Change one
        </button>
      </div>
    </div>
  )
}
