import { afterEach, describe, expect, it, vi } from 'vitest'
import { robotsFor } from './page-metadata'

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
