import { island } from '@pyreon/zero'

/**
 * Everything on the site that runs in the browser. Pages are static HTML
 * (`hydrate = 'islands'` in the root layout), so a handler or a changing
 * signal outside one of these does nothing. Props must be JSON.
 */
export const SiteTools = island(() => import('./SiteTools'), { name: 'SiteTools', hydrate: 'idle' })
export const Trace = island(() => import('./Trace'), { name: 'Trace', hydrate: 'idle' })

export const PriceDemo = island(() => import('./PriceDemo'), {
  name: 'PriceDemo',
  hydrate: 'visible',
})

export const VariantDemo = island(() => import('./VariantDemo'), {
  name: 'VariantDemo',
  hydrate: 'visible',
})

export const CopyEmail = island(() => import('./CopyEmail'), {
  name: 'CopyEmail',
  hydrate: 'visible',
})

export const PostTools = island(() => import('./PostTools'), { name: 'PostTools', hydrate: 'idle' })
