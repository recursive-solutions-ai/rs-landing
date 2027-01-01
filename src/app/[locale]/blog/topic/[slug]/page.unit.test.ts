import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getBlogTopic } from '@growth-engine/sdk-server'
import { getDbOrNull } from '@/lib/db'
import BlogTopicPage, { generateMetadata } from './page'

vi.mock('@growth-engine/sdk-server', () => ({ getBlogTopic: vi.fn(), getBlogTopics: vi.fn(async () => []) }))
vi.mock('@/lib/db', () => ({ getDbOrNull: vi.fn() }))
vi.mock('next/navigation', () => ({
	redirect: vi.fn((to: string) => { throw new Error(`REDIRECT ${to}`) }),
	notFound: vi.fn(() => { throw new Error('NOT_FOUND') }),
}))
vi.mock('@/components/rs/BlogIndex', () => ({ BlogIndex: () => null }))
vi.mock('@/components/rs/TopicPills', () => ({ TopicPills: () => null, asLabel: (s: string) => s }))
vi.mock('@/components/site/ClosingSection', () => ({ ClosingSection: () => null }))

const props = (slug: string) => ({ params: Promise.resolve({ locale: 'en', slug }) })
const live = { topic: { slug: 'using-ai', label: 'using ai', postCount: 2, postSlugs: [] }, posts: [] }

describe('blog topic page', () => {
	beforeEach(() => {
		vi.mocked(getDbOrNull).mockReturnValue({} as never)
		vi.mocked(getBlogTopic).mockReset()
		vi.spyOn(console, 'error').mockImplementation(() => {})
	})
	afterEach(() => vi.restoreAllMocks())

	it('renders a live topic', async () => {
		vi.mocked(getBlogTopic).mockResolvedValue(live as never)
		await expect(BlogTopicPage(props('using-ai'))).resolves.toBeTruthy()
		expect((await generateMetadata(props('using-ai'))).alternates?.canonical).toContain('/blog/topic/using-ai')
	})

	it('redirects an unknown topic to the blog, from the page only', async () => {
		vi.mocked(getBlogTopic).mockResolvedValue(null)
		await expect(generateMetadata(props('gone'))).resolves.toEqual({})
		await expect(BlogTopicPage(props('gone'))).rejects.toThrow(/^REDIRECT \/blog$/)
	})

	it('logs a database error and fails instead of redirecting', async () => {
		vi.mocked(getBlogTopic).mockRejectedValue(new Error('connection dropped'))
		await expect(generateMetadata(props('using-ai'))).resolves.toEqual({})
		await expect(BlogTopicPage(props('using-ai'))).rejects.toThrow('connection dropped')
		expect(console.error).toHaveBeenCalled()
	})

	it('does the same when the database is not configured', async () => {
		vi.mocked(getDbOrNull).mockReturnValue(null)
		await expect(BlogTopicPage(props('using-ai'))).rejects.toThrow('not configured')
		expect(console.error).toHaveBeenCalled()
	})
})
