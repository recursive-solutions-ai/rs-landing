import { getBlogPosts } from '@growth-engine/sdk-server'
import type { BlogCardPost } from '@/components/blog/BlogCard'
import { getDbOrNull } from '@/lib/db'

const LATEST_POSTS = 3

/**
 * The newest published posts in one language, in the blog list's order. Empty
 * without a database or posts. A failed read is logged and also comes back
 * empty: the homepage has to load whether or not the blog does.
 */
export async function getLatestPosts(locale: string): Promise<BlogCardPost[]> {
	const db = getDbOrNull()
	if (!db) return []
	try {
		return await getBlogPosts(db, { locale, limit: LATEST_POSTS })
	} catch (error) {
		console.error('[home] latest posts unavailable, section left out:', error)
		return []
	}
}
