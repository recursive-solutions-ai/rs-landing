import { describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { proxy } from './proxy'

vi.mock('./i18n/config', () => ({
	defaultLocale: 'en', supportedLocales: ['en'], isMultiLang: false,
	isSupportedLocale: (l: string) => l === 'en',
}))

describe('default language lives at the site root', () => {
	it.each([
		['/en', '/'],
		['/en/blog', '/blog'],
		['/en/blog/some-post', '/blog/some-post'],
	])('301s %s to %s', (from, to) => {
		const response = proxy(new NextRequest(`https://www.recursive-solutions.com${from}`))
		expect(response.status).toBe(301)
		expect(response.headers.get('location'))
			.toBe(`https://www.recursive-solutions.com${to}`)
	})

	it('preserves query parameters when stripping the default locale', () => {
		expect(proxy(new NextRequest('https://www.recursive-solutions.com/en?utm_source=test'))
			.headers.get('location'))
			.toBe('https://www.recursive-solutions.com/?utm_source=test')
	})

	it.each(['/', '/blog', '/services/grow', '/contact', '/api/health', '/robots.txt'])(
		'does not redirect %s', (path) => {
			expect(proxy(new NextRequest(`https://www.recursive-solutions.com${path}`))
				.headers.get('location')).toBeNull()
		},
	)

	it('serves the bare path by internal rewrite, tagged with the locale', () => {
		const response = proxy(new NextRequest('https://www.recursive-solutions.com/blog'))
		expect(response.headers.get('x-locale')).toBe('en')
		expect(response.headers.get('x-middleware-rewrite'))
			.toBe('https://www.recursive-solutions.com/en/blog')
	})

	it('rewrites the homepage without a trailing slash', () => {
		expect(proxy(new NextRequest('https://www.recursive-solutions.com/'))
			.headers.get('x-middleware-rewrite'))
			.toBe('https://www.recursive-solutions.com/en')
	})

	it('keeps local development on its own origin', () => {
		expect(proxy(new NextRequest('http://localhost:3000/en/blog')).headers.get('location'))
			.toBe('http://localhost:3000/blog')
	})
})

describe('retired pages', () => {
	it.each([
		['/lucy', '/services/grow'],
		['/lucy-v2', '/services/grow'],
		['/how-lucy-works', '/services/grow'],
		['/free-seo-geo-review', '/contact'],
	])('moves %s to %s for good, query parameters kept', (from, to) => {
		const response = proxy(new NextRequest(`https://www.recursive-solutions.com${from}?utm_source=post&utm_medium=email`))
		expect(response.status).toBe(301)
		expect(response.headers.get('location'))
			.toBe(`https://www.recursive-solutions.com${to}?utm_source=post&utm_medium=email`)
		// The new address answers without another redirect.
		expect(proxy(new NextRequest(response.headers.get('location')!)).headers.get('location')).toBeNull()
	})

	it.each([
		'https://recursive-solutions.com/how-lucy-works?ref=a',
		'https://www.recursive-solutions.com/en/how-lucy-works?ref=a',
		'https://recursive-solutions.com/en/how-lucy-works?ref=a',
	])('takes one hop from %s too', (from) => {
		const response = proxy(new NextRequest(from))
		expect(response.status).toBe(301)
		expect(response.headers.get('location')).toBe('https://www.recursive-solutions.com/services/grow?ref=a')
	})

	it.each(['/lucy/pricing', '/lucy-v3', '/referral-review', '/estimate-follow-up', '/coming-soon'])(
		'does not redirect %s', (path) => {
			expect(proxy(new NextRequest(`https://www.recursive-solutions.com${path}`)).headers.get('location')).toBeNull()
		},
	)
})

describe('old blog topic pages', () => {
	it.each([
		['service-business-automation', 'daily-operations'],
		['workflow-audit', 'daily-operations'],
		['ai-integration', 'using-ai'],
		['ai-integration-consulting', 'using-ai'],
		['operational-efficiency-ai', 'using-ai'],
		['content-marketing-for-accounting-firms', 'tax-and-accounting-firms'],
		['how-to-get-more-tax-clients', 'tax-and-accounting-firms'],
		['marketing-automation-for-small-business', 'websites-and-marketing'],
		['service-business-quoting', 'new-clients-and-follow-up'],
	])('301s %s to %s in one hop', (from, to) => {
		const target = `https://www.recursive-solutions.com/blog/topic/${to}?ref=a`
		for (const address of [
			`https://www.recursive-solutions.com/blog/topic/${from}`,
			`https://recursive-solutions.com/blog/topic/${from}`,
			`https://www.recursive-solutions.com/en/blog/topic/${from}`,
			`https://recursive-solutions.com/en/blog/topic/${from}`,
		]) {
			const response = proxy(new NextRequest(`${address}?ref=a`))
			expect(response.status).toBe(301)
			expect(response.headers.get('location')).toBe(target)
		}
		expect(proxy(new NextRequest(target)).headers.get('location')).toBeNull()
	})
})

describe('host canonicalization', () => {
	it('redirects the apex to www in one hop, keeping the path', () => {
		const response = proxy(new NextRequest('https://recursive-solutions.com/blog?utm_source=test'))
		expect(response.status).toBe(301)
		expect(response.headers.get('location'))
			.toBe('https://www.recursive-solutions.com/blog?utm_source=test')
		// The destination must answer without another redirect — no chain.
		expect(proxy(new NextRequest(response.headers.get('location')!)).headers.get('location'))
			.toBeNull()
	})

	it('sends the apex homepage straight to the www root, never to /en', () => {
		expect(proxy(new NextRequest('https://recursive-solutions.com/')).headers.get('location'))
			.toBe('https://www.recursive-solutions.com/')
	})
})
