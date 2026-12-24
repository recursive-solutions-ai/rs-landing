import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getClientDb } from '@growth-engine/sdk-server'
import { getLatestPosts } from './latest-posts'

// Runs the real query against an in-memory database, so the choice of posts is
// tested where it is made (the SDK's SQL), not on a copy of the rule.
const source = vi.hoisted(() => ({ db: null as unknown }))
vi.mock('@/lib/db', () => ({ getDbOrNull: () => source.db }))

// The blog_posts columns the SDK reads.
const BLOG_POSTS_TABLE = `CREATE TABLE blog_posts (
	id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, url_path TEXT, title TEXT NOT NULL, content TEXT NOT NULL,
	language TEXT NOT NULL DEFAULT 'en', parent_post_id TEXT, author_id TEXT, status TEXT NOT NULL DEFAULT 'draft',
	hero_image_url TEXT, seo_title TEXT, seo_desc TEXT, keywords TEXT, location_label TEXT, source_content_hash TEXT,
	source_snapshot TEXT, published_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
)`

type Fixture = { slug: string; date: string; status?: 'draft' | 'published' | 'archived'; language?: string }

async function useDatabase(posts: Fixture[]) {
	const db = getClientDb('file::memory:', '')
	await db.$client.execute(BLOG_POSTS_TABLE)
	for (const { slug, date, status = 'published', language = 'en' } of posts) {
		const seconds = Date.parse(date) / 1000
		await db.$client.execute({
			sql: 'INSERT INTO blog_posts (id, slug, title, content, language, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
			args: [slug, slug, `Title of ${slug}`, 'Body', language, status, seconds, seconds],
		})
	}
	source.db = db
}

const slugs = async () => (await getLatestPosts('en')).map((post) => post.slug)

describe('getLatestPosts', () => {
	beforeEach(() => {
		source.db = null
	})

	it('returns the three newest posts, newest first, whatever order they are stored in', async () => {
		await useDatabase([
			{ slug: 'september', date: '2026-09-22' },
			{ slug: 'december', date: '2026-12-21' },
			{ slug: 'july', date: '2026-07-20' },
			{ slug: 'november', date: '2026-11-30' },
			{ slug: 'october', date: '2026-10-05' },
		])
		expect(await slugs()).toEqual(['december', 'november', 'october'])
	})

	it('skips drafts, archived posts and other languages, however new', async () => {
		await useDatabase([
			{ slug: 'draft', date: '2026-12-23', status: 'draft' },
			{ slug: 'archived', date: '2026-12-22', status: 'archived' },
			{ slug: 'french', date: '2026-12-21', language: 'fr' },
			{ slug: 'live', date: '2026-07-20' },
		])
		expect(await slugs()).toEqual(['live'])
	})

	it('returns nothing without a database or without posts', async () => {
		expect(await slugs()).toEqual([])
		await useDatabase([])
		expect(await slugs()).toEqual([])
	})

	it('returns nothing and logs why when the database fails, so the homepage still loads', async () => {
		const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
		source.db = getClientDb('file::memory:', '') // no blog_posts table
		expect(await slugs()).toEqual([])
		expect(logged).toHaveBeenCalledWith(expect.stringContaining('[home]'), expect.anything())
		logged.mockRestore()
	})
})
