import type { ComponentFn } from '@pyreon/core'
import { h, onMount, Show } from '@pyreon/core'
import { useHotkey } from '@pyreon/hotkeys'
import { signal } from '@pyreon/reactivity'
import { initTheme, toggleTheme } from '@pyreon/zero/theme'

type PaletteModule = typeof import('./Palette')

/**
 * The header's two buttons. The command palette is a separate chunk that loads
 * the first time someone opens it, with the button or with ⌘K / Ctrl K.
 */
export default function SiteTools() {
  const Palette = signal<ComponentFn | null>(null)
  let loaded: Promise<PaletteModule> | undefined

  const open = async () => {
    loaded ??= import('./Palette')
    const mod = await loaded.catch(() => null)
    if (!mod) {
      // The connection failed. Forget the attempt, so that the next press makes a new one.
      loaded = undefined
      return
    }
    if (Palette.peek() === null) Palette.set(() => mod.default)
    mod.palette.toggle()
  }

  initTheme()

  useHotkey('mod+k', () => void open(), {
    description: 'Open the command menu',
    enableOnInputs: true,
  })

  // The markup is static until this runs; tests and screenshots wait for it.
  onMount(() => {
    document.documentElement.dataset['tools'] = 'ready'
  })

  return (
    <div class="tools">
      <button
        type="button"
        class="tool"
        aria-label="Search and commands"
        aria-haspopup="dialog"
        onClick={open}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            cx="10.5"
            cy="10.5"
            r="6"
          />
          <path d="m15 15 5.2 5.2" />
        </svg>
      </button>
      <button
        type="button"
        class="tool"
        aria-label="Switch between light and dark"
        onClick={toggleTheme}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          class="tool__sun"
        >
          <circle
            cx="12"
            cy="12"
            r="4"
          />
          <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          class="tool__moon"
        >
          <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z" />
        </svg>
      </button>
      <Show when={() => Palette() !== null}>{() => h(Palette() as ComponentFn, null)}</Show>
    </div>
  )
}
