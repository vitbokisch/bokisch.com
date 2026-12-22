import type { Signal } from '@pyreon/reactivity'

export interface Quote {
  name: string
  price: Signal<number>
  /** How many times the row's component has run. */
  runs: number
}

export function PriceRow(props: { quote: Quote }) {
  const { name, price } = props.quote
  props.quote.runs++ // stays at 1, however often the price changes

  return (
    <tr>
      <th scope="row">{name}</th>
      <td>{() => price().toFixed(2)}</td>
    </tr>
  )
}
