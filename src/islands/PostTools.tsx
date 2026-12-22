import { onMount } from '@pyreon/core'

import { copyText } from './copy'

/** Wires the copy buttons that the markdown pipeline prints in every code block. */
export default function PostTools() {
  onMount(() => {
    const onClick = (e: MouseEvent) => {
      const button = e.target instanceof Element ? e.target.closest('.code-block__copy') : null
      const code = button?.closest('.code-block')?.querySelector('pre')?.textContent
      if (code) void copyText(code, 'Code copied')
    }
    document.addEventListener('click', onClick)
    document.documentElement.dataset['copy'] = 'ready'

    return () => document.removeEventListener('click', onClick)
  })

  return <span hidden />
}
