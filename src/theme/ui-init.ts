import { init } from '@pyreon/ui-core'
// Registers unistyle's theme engine before the first <PyreonUI> renders.
import '@pyreon/unistyle'

/**
 * CSS-variables mode: every `mode(light, dark)` pair becomes one custom
 * property that `<html data-theme>` flips. That lets one prerendered page
 * serve both themes, with the pre-paint script choosing before first paint.
 */
init({ cssVariables: { attribute: 'data-theme' } })
