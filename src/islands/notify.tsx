// pyreon-lint-disable-file pyreon/no-window-in-ssr -- runs only from a click or key press, never on the server
import { mount } from '@pyreon/runtime-dom'
import { toast, Toaster } from '@pyreon/toast'

let ready = false

/** Show a short message. Loaded on first use; it mounts the one toaster the page has. */
export function notify(message: string, kind: 'success' | 'error' = 'success') {
  if (!ready) {
    ready = true
    const host = document.body.appendChild(document.createElement('div'))
    mount(<Toaster position="bottom-center" />, host)
  }

  toast[kind](message)
}
