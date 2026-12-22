import { type LoaderData, useLoaderData } from '@pyreon/router'

import { blog, toPostLink } from '~/blog'
import { Home } from '~/pages/Home'

export const loader = async () => ({ posts: (await blog.getPosts()).slice(0, 3).map(toPostLink) })

export default function HomeRoute() {
  const data = useLoaderData<LoaderData<typeof loader>>()

  return <Home posts={data().posts} />
}
