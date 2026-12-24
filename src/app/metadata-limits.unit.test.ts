import { afterEach, describe, expect, it, vi } from 'vitest'
import { PAGES_2027 } from '@/lib/sitemap-shared'

// The launch switch, flipped per test to cover both positions.
const indexing = vi.hoisted(() => ({ on: false }))
vi.mock('@/lib/indexing-switch', () => ({
	get INDEX_2027_PAGES() {
		return indexing.on
	},
}))

// The blog index loads posts from the DB; no DB in tests, so it must render with none.
vi.mock('@/lib/db', () => ({ getDbOrNull: () => null }))

type MetaModule = {
	generateMetadata: (args: { params: Promise<{ locale: string }> }) => Promise<{
		title?: unknown
		description?: unknown
		robots?: unknown
	}>
}

const pages: Array<[string, () => Promise<MetaModule>]> = [
	['free-seo-geo-review', () => import('./[locale]/free-seo-geo-review/page')],
]

// Finished 2027 pages by path: the indexing switch decides whether they are indexable.
const switchedPages: Array<[string, () => Promise<MetaModule>]> = [
	['', () => import('./[locale]/page')],
	['/services/launch', () => import('./[locale]/services/launch/page')],
	['/services/grow', () => import('./[locale]/services/grow/page')],
	['/services/operate', () => import('./[locale]/services/operate/page')],
	['/blog', () => import('./[locale]/blog/page')],
	['/contact', () => import('./[locale]/contact/layout')],
	['/industries', () => import('./[locale]/industries/page')],
	['/industries/professional-services', () => import('./[locale]/industries/professional-services/page')],
	['/industries/tax', () => import('./[locale]/industries/tax/page')],
	['/industries/financial-services', () => import('./[locale]/industries/financial-services/page')],
	['/industries/consultants', () => import('./[locale]/industries/consultants/page')],
	['/industries/contractors', () => import('./[locale]/industries/contractors/page')],
	['/industries/startups', () => import('./[locale]/industries/startups/page')],
	['/our-work', () => import('./[locale]/our-work/page')],
	['/use-cases/roadmap-tax', () => import('./[locale]/use-cases/roadmap-tax/page')],
	['/use-cases/livecase', () => import('./[locale]/use-cases/livecase/page')],
	['/use-cases/my-little-paris', () => import('./[locale]/use-cases/my-little-paris/page')],
	['/use-cases/mantle-tax', () => import('./[locale]/use-cases/mantle-tax/page')],
	['/about', () => import('./[locale]/about/page')],
	['/privacy', () => import('./[locale]/privacy/layout')],
	['/legal', () => import('./[locale]/legal/layout')],
	['/cookies', () => import('./[locale]/cookies/layout')],
]

// Preview-only pages that are deleted before launch: noindex whatever the switch says.
const neverIndexedPages: Array<[string, () => Promise<MetaModule>]> = [
	['coming-soon placeholder', () => import('./[locale]/coming-soon/page')],
]

// Titles the December 23 brief gives word for word that run past 60 characters. The
// limit covers only the titles we write, so each of these is pinned to its exact wording.
const BRIEF_TITLES: Readonly<Record<string, string>> = {
	'': 'Recursive Solutions: Launch, Grow and Operate Your Small Business',
	'/industries/tax': 'Intake, Billing and Marketing Help for Tax and Accounting Firms',
}

describe('page metadata stays within audit limits (title 10-60, description 50-160)', () => {
	for (const [name, load] of [...pages, ...switchedPages, ...neverIndexedPages]) {
		for (const locale of ['en', 'fr']) {
			it(`${name || 'home'} (${locale})`, async () => {
				const mod = await load()
				const meta = await mod.generateMetadata({ params: Promise.resolve({ locale }) })
				expect(typeof meta.title).toBe('string')
				expect(typeof meta.description).toBe('string')
				const title = meta.title as string
				const description = meta.description as string
				if (name in BRIEF_TITLES) {
					expect(title).toBe(BRIEF_TITLES[name])
				} else {
					expect(title.length).toBeGreaterThanOrEqual(10)
					expect(title.length).toBeLessThanOrEqual(60)
				}
				expect(description.length).toBeGreaterThanOrEqual(50)
				expect(description.length).toBeLessThanOrEqual(160)
			})
		}
	}
})

describe('the indexing switch', () => {
	afterEach(() => {
		indexing.on = false
	})

	async function robotsOf(load: () => Promise<MetaModule>, locale: string) {
		const mod = await load()
		return (await mod.generateMetadata({ params: Promise.resolve({ locale }) })).robots
	}

	it('covers every page the switch controls', () => {
		expect(switchedPages.map(([path]) => path).sort()).toEqual([...PAGES_2027].sort())
	})

	for (const locale of ['en', 'fr']) {
		for (const [path, load] of switchedPages) {
			it(`${path || 'home'} (${locale}) is noindex when off and indexable when on`, async () => {
				expect(await robotsOf(load, locale)).toEqual({ index: false, follow: true })
				indexing.on = true
				expect(await robotsOf(load, locale)).toEqual({ index: true, follow: true })
			})
		}

		for (const [name, load] of neverIndexedPages) {
			it(`${name} (${locale}) stays noindex when on`, async () => {
				indexing.on = true
				expect(await robotsOf(load, locale)).toMatchObject({ index: false })
			})
		}

		it(`leaves pages outside the redesign alone (${locale})`, async () => {
			for (const [, load] of pages) expect(await robotsOf(load, locale)).toBeUndefined()
		})
	}
})
