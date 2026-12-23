import { blog } from '~/blog'

export const getStaticPaths = blog.tagPagePaths
export default blog.TagPage
