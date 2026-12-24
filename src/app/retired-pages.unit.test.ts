import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import CatchAllPage from './[locale]/[...rest]/page'

vi.mock('server-only', () => ({}))
const getLandingPage = vi.hoisted(() => vi.fn())
vi.mock('@growth-engine/sdk-server', () => ({ getLandingPage, getClientDb: vi.fn() }))
vi.mock('@/lib/db', () => ({ getDbOrNull: () => ({}) }))

/** The digest Next puts on the error `notFound()` throws. */
const NOT_FOUND = { digest: 'NEXT_HTTP_ERROR_FALLBACK;404' }
const visit = (path: string) => CatchAllPage({ params: Promise.resolve({ locale: 'en', rest: path.split('/').slice(1) }) })

// These pages were never public, so they get no redirect: with their files gone
// they fall through to the catch-all route, which knows no such page.
describe('pages that were never public answer 404', () => {
	beforeEach(() => getLandingPage.mockResolvedValue(null))

	it.each(['/referral-review', '/estimate-follow-up', '/coming-soon'])('%s', async (path) => {
		expect(existsSync(fileURLToPath(new URL(`./[locale]${path}/page.tsx`, import.meta.url)))).toBe(false)
		await expect(visit(path)).rejects.toMatchObject(NOT_FOUND)
	})
})
