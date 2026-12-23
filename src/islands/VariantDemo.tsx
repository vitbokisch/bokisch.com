import { For } from '@pyreon/core'
import { signal } from '@pyreon/reactivity'

const STATES = ['primary', 'accent', 'outline'] as const
const SIZES = ['small', 'medium', 'large'] as const

interface AxisProps {
  name: string
  options: readonly string[]
  value: string
  onPick: (option: string) => void
}

function Axis(props: AxisProps) {
  return (
    <fieldset class="axis">
      <legend>{props.name}</legend>
      <For
        each={props.options}
        by={(o) => o}
      >
        {(o) => (
          <label class="axis__option">
            <input
              type="radio"
              name={props.name}
              value={o}
              checked={() => props.value === o}
              onChange={() => props.onPick(o)}
            />
            <span>{o}</span>
          </label>
        )}
      </For>
    </fieldset>
  )
}

/** The site's own Button, with its two dimensions to switch. */
export default function VariantDemo() {
  const state = signal<string>('accent')
  const size = signal<string>('large')

  return (
    <div class="variants">
      <div class="variants__stage">
        <span class={() => `btn btn--${state()} btn--${size()}`}>Ship it</span>
      </div>
      <pre class="variants__code">
        <code>
          {'<Button state="'}
          <b>{() => state()}</b>
          {'" size="'}
          <b>{() => size()}</b>
          {'">'}
        </code>
      </pre>
      <div class="variants__axes">
        <Axis
          name="state"
          options={STATES}
          value={state()}
          onPick={(o) => state.set(o)}
        />
        <Axis
          name="size"
          options={SIZES}
          value={size()}
          onPick={(o) => size.set(o)}
        />
      </div>
    </div>
  )
}
