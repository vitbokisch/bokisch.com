import { blog } from '~/blog'

export const getStaticPaths = blog.postPaths
export default blog.PostPage
