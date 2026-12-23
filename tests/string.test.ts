import { describe, expect, it } from 'vitest'

import { createString, toPath } from '../src/islands/string.ts'

const settle = (limit: number) => {
  const string = createString(241, limit)
  let peak = 0
  let frames = 1
  string.pluck(0.34, -limit)

  while (string.step() && frames < 2000) {
    frames++
    peak = Math.max(peak, ...string.y.map(Math.abs))
  }

  return { string, peak, frames }
}

describe('the hero line', () => {
  it('comes to rest within five seconds at 60 frames a second', () => {
    const { string, frames } = settle(44)
    expect(frames).toBeGreaterThan(60)
    expect(frames).toBeLessThan(300)
    expect(string.y.every((v) => v === 0)).toBe(true)
  })

  it('never moves past its limit, so the portrait’s edge stays covered', () => {
    expect(settle(44).peak).toBeLessThanOrEqual(44)
  })

  it('draws a flat path at rest', () => {
    expect(toPath(new Float32Array(3), 100, 60)).toBe('M0 60.0L50.0 60.0L100.0 60.0')
  })
})
