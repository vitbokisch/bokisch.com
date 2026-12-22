import { blog } from '~/blog'

export const getStaticPaths = blog.tagPaths
export default blog.TagPage
