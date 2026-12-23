/** A plucked string: a damped wave on a fixed row of points, held at both ends. */
export interface PluckedString {
  /** Displacement of each point from rest, in viewBox units. */
  readonly y: Float32Array
  /** Pull the string by `amount` around `at` (0 to 1 along its length) and let go. */
  pluck(at: number, amount: number): void
  /** Advance one frame. Returns false once the string has come to rest. */
  step(): boolean
}

/** How strongly neighbours pull on each other: the speed of the travelling wave. */
const TENSION = 0.2
/** Pull back to rest. It makes the wave ripple behind its front instead of moving as one bump. */
const RETURN = 0.012
const DAMPING = 0.989
const SUBSTEPS = 3
const REST = 0.12
/** Half-width of a pluck, as a share of the string. */
const SPREAD = 0.02

export function createString(points: number, limit: number): PluckedString {
  const y = new Float32Array(points)
  const v = new Float32Array(points)
  const last = points - 1
  const clamp = (n: number) => Math.max(-limit, Math.min(limit, n))

  return {
    y,
    pluck(at, amount) {
      const center = at * last

      for (let i = 1; i < last; i++) {
        const d = (i - center) / (SPREAD * last)
        y[i] = clamp((y[i] as number) + amount * Math.exp(-d * d))
      }
    },
    step() {
      for (let s = 0; s < SUBSTEPS; s++) {
        for (let i = 1; i < last; i++) {
          const here = y[i] as number
          const bend = (y[i - 1] as number) + (y[i + 1] as number) - 2 * here
          v[i] = ((v[i] as number) + bend * TENSION - here * RETURN) * DAMPING
        }

        for (let i = 1; i < last; i++) y[i] = clamp((y[i] as number) + (v[i] as number))
      }

      let most = 0

      for (let i = 1; i < last; i++) {
        most = Math.max(most, Math.abs(y[i] as number), Math.abs(v[i] as number))
      }

      if (most >= REST) return true
      y.fill(0)
      v.fill(0)

      return false
    },
  }
}

/** The string as an SVG path across a `width`-wide box, resting at `rest`. */
export function toPath(y: Float32Array, width: number, rest: number): string {
  const step = width / (y.length - 1)
  let d = `M0 ${(rest + (y[0] as number)).toFixed(1)}`

  for (let i = 1; i < y.length; i++) {
    d += `L${(i * step).toFixed(1)} ${(rest + (y[i] as number)).toFixed(1)}`
  }

  return d
}
