import { afterEach, describe, expect, it, vi } from 'vitest'
import { canonicalMetadata, robotsFor } from './page-metadata'

const indexing = vi.hoisted(() => ({ on: false }))
vi.mock('./indexing-switch', () => ({
	get INDEX_2027_PAGES() {
		return indexing.on
	},
}))

describe('robotsFor', () => {
	afterEach(() => {
		indexing.on = false
	})

	it('puts the blog list and every topic page behind the indexing switch', () => {
		for (const path of ['/blog', '/blog/topic/workflow-automation']) {
			expect(robotsFor(path)).toEqual({ index: false, follow: true })
		}
		indexing.on = true
		for (const path of ['/blog', '/blog/topic/workflow-automation']) {
			expect(robotsFor(path)).toEqual({ index: true, follow: true })
		}
	})

	it('never touches a blog post, which stays indexable', () => {
		expect(robotsFor('/blog/my-post')).toBeUndefined()
		expect(robotsFor('/blog/topic')).toBeUndefined()
	})
})

describe('canonicalMetadata', () => {
	const words = { title: 'A page title', description: 'A page description' }

	it('marks a page as an article in its link preview only when asked', () => {
		expect(canonicalMetadata('/use-cases/livecase', 'en', { ...words, type: 'article' }).openGraph).toMatchObject({
			...words,
			type: 'article',
		})
		expect(canonicalMetadata('/our-work', 'en', words).openGraph).not.toHaveProperty('type')
	})
})
