import { blog } from '~/blog'

export const getStaticPaths = blog.pagePaths
export default blog.IndexPage
