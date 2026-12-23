import './styles/site.css'
// Pages are rendered by the server build, which does not write its optimised
// images to dist. Importing them here makes the browser build emit the files.
import '~/assets/images/vit-profile.png?optimize'
import { startClientLazy } from '@pyreon/zero/client-lazy'
import * as islands from 'virtual:pyreon/islands-registry'

// A page opened before a deploy can ask for a chunk that no longer exists.
// Reload once to get the new page; the flag stops a loop if that does not help.
// Safari reports the same error when you leave while a chunk is loading, and a
// reload would then cancel your click. So check that this build is really gone.
addEventListener('vite:preloadError', async () => {
  if (sessionStorage.getItem('reloaded') === location.pathname) return

  const gone = await fetch(import.meta.url, { method: 'HEAD', cache: 'no-store' }).then(
    (response) => response.status === 404,
    () => false,
  )
  if (!gone) return

  sessionStorage.setItem('reloaded', location.pathname)
  location.reload()
})

startClientLazy({ routes: () => import('virtual:zero/routes'), islands })
