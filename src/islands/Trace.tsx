import { onMount } from '@pyreon/core'
import { computed, signal } from '@pyreon/reactivity'

import { createString, toPath } from './string'

const WIDTH = 1200
const HEIGHT = 120
const REST = 60
const POINTS = 241
/** The furthest the line moves. The portrait reaches this far below it, so a dip never shows its edge. */
const REACH = 44
const FLAT = toPath(new Float32Array(POINTS), WIDTH, REST)

const number = new Intl.NumberFormat('en')

/**
 * The line the hero stands on. Plucked once on arrival and by the pointer after
 * that; it settles and stops drawing when nothing touches it.
 *
 * It is also the site's shortest demonstration of Pyreon. `line` is a signal,
 * two `d` attributes read it, a text node counts it, and this function body runs
 * once however long the line moves.
 */
export default function Trace() {
  let runs = 0
  runs++

  const line = signal(FLAT)
  const updates = signal(0)
  const area = computed(() => `${line()}V${HEIGHT}H0Z`)
  let svg: SVGElement | null = null

  onMount(() => {
    const string = createString(POINTS, REACH)
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let lastX = -1

    const draw = () => {
      const moving = string.step()
      line.set(toPath(string.y, WIDTH, REST))
      updates.update((n) => n + 1)
      frame = moving ? requestAnimationFrame(draw) : 0
    }
    const pluck = (at: number, amount: number) => {
      if (calm.matches || document.hidden) return
      string.pluck(at, amount)
      if (frame === 0) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const box = svg?.getBoundingClientRect()

      if (!box || e.clientY < box.top - 40 || e.clientY > box.bottom + 40) {
        lastX = -1
        return
      }

      const speed = lastX < 0 ? 0 : Math.min(1, Math.abs(e.clientX - lastX) / 40)
      lastX = e.clientX

      if (speed > 0) {
        pluck(e.clientX / box.width, (e.clientY < box.top + REST ? 1 : -1) * 16 * speed)
      }
    }
    const onDown = (e: PointerEvent) => {
      const box = svg?.getBoundingClientRect()

      if (box && e.clientY > box.top - 40 && e.clientY < box.bottom + 40) {
        pluck(e.clientX / box.width, -REACH)
      }
    }

    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerdown', onDown, { passive: true })
    pluck(0.34, -REACH)

    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
    }
  })

  return (
    <div class="trace">
      <svg
        ref={(el: SVGElement | null) => {
          svg = el
        }}
        class="trace__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          class="trace__ground"
          d={() => area()}
        />
        <path
          class="trace__line"
          d={() => line()}
        />
      </svg>
      <p class="trace__note">
        <span>
          This line is a Pyreon component. It has run {String(runs)} time and updated{' '}
          <b>{() => number.format(updates())}</b> times since you arrived.
        </span>
        <a href="/open-source/">How that works</a>
      </p>
    </div>
  )
}
