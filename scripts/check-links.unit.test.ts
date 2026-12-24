import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { blogNotice, checkLinks } from './check-links.mjs'

const PAGES: Record<string, string> = {
	'/': '<a href="/about#team">Team</a> <a href="/old">Moved</a> <a href="https://other.example/x">Away</a> <a href="mailto:a@b.example">Mail</a>',
	'/about':
		'<h2 id="team">Team</h2> <a class="x" href="/missing?a=1&amp;b=2">Gone</a> <a href="/#nowhere">Section</a> <img alt="" src="/_next/image?url=%2Flost.png&amp;w=640&amp;q=75"/>',
	'/new': '<a href="https://www.recursive-solutions.com/gone">Live address</a> <script>const s = \'<a href="/in-a-script">\'</script>',
}

let server: Server
let base: string
beforeAll(async () => {
	server = createServer((request, response) => {
		const { pathname } = new URL(request.url ?? '/', 'http://x')
		if (pathname === '/old') return response.writeHead(301, { Location: '/new' }).end()
		const html = PAGES[pathname]
		response.writeHead(html ? 200 : 404, { 'Content-Type': 'text/html' }).end(html ?? 'Not found')
	})
	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
	base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})
afterAll(() => new Promise((resolve) => server.close(resolve)))

describe('checkLinks', () => {
	it('names each broken link and the page it is on, and nothing else', async () => {
		const { pages, failures } = await checkLinks(base, [{ page: '(start)', link: '/' }])
		expect(pages.sort()).toEqual(['/', '/about', '/old'])
		expect(failures).toHaveLength(4)
		expect(failures).toEqual(
			expect.arrayContaining([
				{ page: '/about', link: '/missing?a=1&b=2', problem: 'answers 404' },
				{ page: '/about', link: '/#nowhere', problem: 'no section with the id "nowhere"' },
				{ page: '/about', link: '/_next/image?url=%2Flost.png&w=640&q=75', problem: 'answers 404' },
				// Reached through the redirect from /old.
				{ page: '/old', link: 'https://www.recursive-solutions.com/gone', problem: 'answers 404' },
			]),
		)
	})

	it('names a link whose #section is malformed, and still reports the rest', async () => {
		const { failures } = await checkLinks(base, [
			{ page: '(start)', link: '/about#100%' },
			{ page: '(start)', link: '/nope' },
		])
		expect(failures).toEqual(
			expect.arrayContaining([
				{ page: '(start)', link: '/about#100%', problem: 'the #section is not a valid address' },
				{ page: '(start)', link: '/nope', problem: 'answers 404' },
			]),
		)
	})

	it('reports a starting address that does not answer', async () => {
		const { failures } = await checkLinks(base, [{ page: '(start)', link: '/nope' }])
		expect(failures).toEqual([{ page: '(start)', link: '/nope', problem: 'answers 404' }])
	})
})

describe('blogNotice', () => {
	it('says so when no post, or no topic page, was checked', () => {
		expect(blogNotice(['/', '/blog'])).toMatch(/blog posts and topic pages were NOT checked/i)
		expect(blogNotice(['/blog', '/blog/a-post'])).toMatch(/^NOTE: topic pages were NOT checked/)
	})

	it('is silent when both were', () => {
		expect(blogNotice(['/blog', '/blog/a-post', '/blog/topic/seo'])).toBeNull()
	})
})
