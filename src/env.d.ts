/// <reference types="vite/client" />

declare module 'virtual:zero/routes' {
  import type { RouteRecord } from '@pyreon/router'
  export const routes: RouteRecord[]
}

declare module 'virtual:pyreon/islands-registry'
declare module 'virtual:zero-content/collections'
declare module 'virtual:zero-content/components'

/** A source file of this site as highlighted HTML (plugins/snippets.ts). */
declare module 'virtual:snippet/*' {
  const html: string
  export default html
}

/**
 * Declared here because `@pyreon/zero/image-types` 0.59.0 ends in `export {}`,
 * which makes its global declarations invisible.
 */
declare module '*.png?optimize' {
  const image: import('@pyreon/zero/image-plugin').ProcessedImage
  export default image
}
