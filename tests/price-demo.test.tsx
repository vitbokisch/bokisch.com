// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from '@pyreon/testing'
import { afterEach, describe, expect, it } from 'vitest'

import PriceDemo from '../src/islands/PriceDemo'

afterEach(cleanup)

const stat = (label: string) =>
  screen.getByText(label).parentElement?.querySelector('dd')?.textContent

describe('PriceDemo', () => {
  it('writes one DOM node per change and never re-runs a row', async () => {
    // happy-dom has no Web Animations API; the flash is decoration.
    Element.prototype.animate ??= (() => undefined) as never
    render(<PriceDemo />)
    const button = screen.getByRole('button', { name: 'Change one' })
    for (let i = 0; i < 12; i++) fireEvent.click(button)

    expect(stat('Prices changed')).toBe('12')
    await waitFor(() => expect(stat('DOM nodes written')).toBe('12'))
    expect(stat('Runs of each row')).toBe('1')
  })
})
