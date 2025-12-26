import { getBlogPostById, blogPosts } from '@/lib/blogData'
import BlogDetailsClient from './BlogDetailsClient'

export const dynamic = 'force-dynamic'
export const revalidate = 0

// Prevent static generation
export async function generateStaticParams() {
  return []
}

interface PageProps {
  params: {
    id: string
  }
}

export default function BlogDetailsPage({ params }: PageProps) {
  const blogId = parseInt(params.id)
  const blogPost = getBlogPostById(blogId)

  return <BlogDetailsClient blogId={blogId} blogPost={blogPost} />
}

