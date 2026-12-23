// pyreon-lint-disable-file pyreon/no-window-in-ssr -- runs only from a click or key press, never on the server
/** Copy text and say so. Falls back to telling the visitor what to do by hand. */
export async function copyText(text: string, done: string) {
  const { notify } = await import('./notify')

  try {
    await navigator.clipboard.writeText(text)
    notify(done)
  } catch {
    notify('Your browser blocked the copy. Select the text and copy it by hand.', 'error')
  }
}
