import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildStaticEntries, buildTopicEntries, SITE_URL } from './sitemap-shared'

// The launch switch, flipped per test to cover both positions.
const indexing = vi.hoisted(() => ({ on: false }))
vi.mock('./indexing-switch', () => ({
	get INDEX_2027_PAGES() {
		return indexing.on
	},
}))

afterEach(() => {
	vi.unstubAllGlobals()
	indexing.on = false
})

function stubFetch(response: () => Promise<Response>) {
	const fetchMock = vi.fn(response)
	vi.stubGlobal('fetch', fetchMock)
	return fetchMock
}

describe('buildTopicEntries', () => {
	beforeEach(() => {
		indexing.on = true
	})

	it('lists no hubs, and asks for none, while the indexing switch is off (they are noindex)', async () => {
		indexing.on = false
		const fetchMock = stubFetch(async () => Response.json([{ slug: 'workflow-automation' }]))
		expect(await buildTopicEntries()).toEqual([])
		expect(fetchMock).not.toHaveBeenCalled()
	})

	it('lists one bare-URL entry per topic hub', async () => {
		const fetchMock = stubFetch(async () =>
			Response.json([
				{ slug: 'cpa-firm-automation', label: 'CPA firm automation', postCount: 6 },
				{ slug: 'workflow-automation', label: 'Workflow automation', postCount: 24 },
			]),
		)

		const entries = await buildTopicEntries()

		expect(fetchMock).toHaveBeenCalledWith(
			`${SITE_URL}/api/rs/content?type=blog-topics&locale=en`,
			expect.anything(),
		)
		expect(entries.map((e) => e.url)).toEqual([
			`${SITE_URL}/blog/topic/cpa-firm-automation`,
			`${SITE_URL}/blog/topic/workflow-automation`,
		])
		expect(entries.every((e) => !e.url.includes('/en/'))).toBe(true)
	})

	it('skips entries without a usable slug', async () => {
		stubFetch(async () => Response.json([{ slug: '' }, { label: 'no slug' }, { slug: 'ok' }]))
		const entries = await buildTopicEntries()
		expect(entries.map((e) => e.url)).toEqual([`${SITE_URL}/blog/topic/ok`])
	})

	it('degrades to no entries when the content API fails', async () => {
		stubFetch(async () => new Response('nope', { status: 500 }))
		expect(await buildTopicEntries()).toEqual([])

		stubFetch(async () => {
			throw new Error('network down')
		})
		expect(await buildTopicEntries()).toEqual([])
	})
})

describe('buildStaticEntries', () => {
	const paths = () => buildStaticEntries().map((e) => e.url.slice(SITE_URL.length))

	it('leaves the 2027 pages out while the indexing switch is off (they are noindex)', () => {
		expect(paths()).not.toContain('/')
		expect(paths()).not.toContain('/contact')
		expect(paths().some((p) => p.startsWith('/services') || p.startsWith('/industries'))).toBe(false)
		expect(paths()).not.toContain('/blog')
		expect(paths().some((p) => p.startsWith('/use-cases'))).toBe(false)
		for (const path of ['/about', '/privacy', '/legal', '/cookies']) expect(paths()).not.toContain(path)
		expect(paths()).toContain('/free-seo-geo-review')
	})

	it('lists the 2027 pages, homepage first, when the switch is on', () => {
		const before = paths()
		indexing.on = true
		const entries = buildStaticEntries()
		expect(entries[0]).toMatchObject({ url: `${SITE_URL}/`, priority: 1 })
		expect(paths()).toEqual(
			expect.arrayContaining([
				'/blog',
				'/contact',
				'/services/launch',
				'/services/grow',
				'/services/operate',
				'/industries',
				'/industries/professional-services',
				'/industries/tax',
				'/industries/financial-services',
				'/industries/consultants',
				'/industries/contractors',
				'/industries/startups',
				'/our-work',
				'/use-cases/roadmap-tax',
				'/use-cases/livecase',
				'/use-cases/my-little-paris',
				'/use-cases/mantle-tax',
				'/about',
				'/privacy',
				'/legal',
				'/cookies',
				...before,
			]),
		)
	})

	it('never lists the preview-only pages', () => {
		for (const on of [false, true]) {
			indexing.on = on
			for (const path of ['/coming-soon', '/referral-review', '/estimate-follow-up']) expect(paths()).not.toContain(path)
		}
	})
})
