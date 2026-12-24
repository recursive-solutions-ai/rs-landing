#!/usr/bin/env node
/**
 * Checks that every internal link in the built site resolves. It only sends GET
 * requests, so it never submits a form.
 *
 *   npm run build && node scripts/check-links.mjs     starts the build on a free port, then stops it
 *   node scripts/check-links.mjs http://localhost:3000     checks a server that is already running
 *
 * It starts from every page file with a fixed address (so a page nothing links to
 * is checked too) and the addresses in public/llms.txt, then follows links to
 * pages it finds. For each page it checks links, images, scripts and styles, and
 * that a `#section` exists on the page it points to. Failures are listed by page
 * and link; the exit code is 1 if there are any.
 */
import { spawn } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { dirname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
/** The live site's own addresses count as internal wherever the check runs. */
const LIVE_HOSTS = ['www.recursive-solutions.com', 'recursive-solutions.com']
const AT_ONCE = 8
const REQUEST_TIMEOUT_MS = 20_000

const decode = (text) =>
	text.replace(/&amp;|&#38;|&#x26;/gi, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/gi, "'")

/** Every address in a page's markup, and every id a link can point to. Scripts' contents are not markup. */
function readPage(html) {
	const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1')
	const links = [...markup.matchAll(/<(a|area|img|script|link|source|iframe)\b[^>]*?\s(?:href|src)="([^"]*)"/gi)]
		// A canonical or alternate link names the live address on purpose.
		.filter(([tag]) => !/\srel="(?:canonical|alternate|preconnect|dns-prefetch)"/i.test(tag))
		.map(([, , address]) => decode(address))
	const ids = new Set([...markup.matchAll(/\s(?:id|name)="([^"]*)"/gi)].map(([, id]) => decode(id)))
	return { links, ids }
}

/** The same-site URL a link leads to, or null for another site, an email address and so on. */
function internalUrl(link, page, base) {
	let url
	try {
		url = new URL(link, page)
	} catch {
		return { broken: 'not a valid address' }
	}
	if (LIVE_HOSTS.includes(url.hostname)) url = new URL(url.pathname + url.search + url.hash, base)
	if (url.origin !== base.origin) return null
	// An optimized image is checked by its source file: resizing each one would only be slow.
	if (url.pathname === '/_next/image') return internalUrl(url.searchParams.get('url') ?? '', page, base)
	return { url }
}

/** Why a link's `#section` does not work on a page with these ids, or null if it does. */
function sectionProblem(hash, ids) {
	// `#top` and `#` always work; `#:~:text=` is a text highlight.
	if (!hash || hash === 'top' || hash.startsWith(':~:') || ids.has(hash)) return null
	try {
		const id = decodeURIComponent(hash)
		return ids.has(id) ? null : `no section with the id "${id}"`
	} catch {
		return 'the #section is not a valid address'
	}
}

/** Crawls from `seeds` and returns `{ pages: [path], links, failures: [{ page, link, problem }] }`. */
export async function checkLinks(baseUrl, seeds) {
	const base = new URL(baseUrl)
	const targets = new Map() // address without its #section -> { from: [{ page, link, hash }], result }
	const queue = []

	function add(page, link, hash, address) {
		let target = targets.get(address)
		if (!target) {
			target = { address, from: [] }
			targets.set(address, target)
			queue.push(target)
		}
		target.from.push({ page, link, hash })
	}

	const failures = []
	function addLink(page, pageUrl, link) {
		const found = internalUrl(link, pageUrl, base)
		if (!found) return
		if (found.broken) {
			failures.push({ page, link, problem: found.broken })
			return
		}
		const { url } = found
		add(page, link, url.hash.slice(1), url.origin + url.pathname + url.search)
	}

	async function visit(target) {
		let response
		try {
			response = await fetch(target.address, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
			if (!response.ok) {
				await response.body?.cancel()
				target.problem = `answers ${response.status}`
				return
			}
			// A redirect out of the site ends the trail.
			if (new URL(response.url).origin !== base.origin || !response.headers.get('content-type')?.includes('text/html')) {
				await response.body?.cancel()
				return
			}
			const { links, ids } = readPage(await response.text())
			target.ids = ids
			const page = new URL(target.address)
			for (const link of new Set(links)) addLink(page.pathname + page.search, response.url, link)
		} catch (error) {
			target.problem = `no answer (${error.cause?.message || error.cause?.code || error.message})`
		}
	}

	for (const { page, link } of seeds) addLink(page, base, link)
	const working = new Set()
	while (queue.length > 0 || working.size > 0) {
		while (queue.length > 0 && working.size < AT_ONCE) {
			const work = visit(queue.shift()).finally(() => working.delete(work))
			working.add(work)
		}
		await Promise.race(working)
	}

	let links = 0
	for (const { from, problem, ids } of targets.values()) {
		for (const { page, link, hash } of from) {
			links++
			const found = problem ?? (ids ? sectionProblem(hash, ids) : null)
			if (found) failures.push({ page, link, problem: found })
		}
	}
	const pages = [...targets.values()].filter((target) => target.ids).map((target) => new URL(target.address).pathname)
	return { pages, links, failures: failures.sort((a, b) => a.page.localeCompare(b.page)) }
}

/** What to say when blog pages were missing from the crawl, so "0 broken" is not read as covering them. */
export function blogNotice(pages) {
	const missing = [
		pages.some((path) => /^\/blog\/(?!topic\/)./.test(path)) ? null : 'blog posts',
		pages.some((path) => path.startsWith('/blog/topic/')) ? null : 'topic pages',
	].filter(Boolean)
	if (missing.length === 0) return null
	const what = missing.join(' and ')
	return `NOTE: ${what} were NOT checked, because the server listed none. That is expected without the blog database (TURSO_DATABASE_URL and TURSO_AUTH_TOKEN); check a server that has it to cover them.`
}

/** Page files with a fixed address, and every address in llms.txt. */
function siteSeeds() {
	const pagesDir = join(ROOT, 'src/app/[locale]')
	const pages = readdirSync(pagesDir, { recursive: true })
		.map((file) => file.split(sep).join('/'))
		.filter((file) => /(^|\/)page\.tsx$/.test(file) && !file.includes('['))
		.map((file) => ({ page: '(page files)', link: `/${file.replace(/\/?page\.tsx$/, '')}` }))
	const llms = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8')
	return [...pages, ...[...llms.matchAll(/https?:\/\/[^\s)]+/g)].map(([link]) => ({ page: '/llms.txt', link }))]
}

function freePort() {
	return new Promise((resolve, reject) => {
		const probe = createServer()
		probe.once('error', reject)
		probe.listen(0, () => {
			const { port } = probe.address()
			probe.close(() => resolve(port))
		})
	})
}

/** Runs `next start` on a free port. The caller stops it. */
async function startBuild() {
	const port = await freePort()
	const server = spawn(process.execPath, [join(ROOT, 'node_modules/next/dist/bin/next'), 'start', '-p', String(port)], {
		cwd: ROOT,
		stdio: ['ignore', 'ignore', 'pipe'],
	})
	let log = ''
	server.stderr.on('data', (chunk) => (log += chunk))
	// Not 127.0.0.1: Next names itself `localhost` in the proxy's rewrites, and another name turns them into a loop.
	const base = `http://localhost:${port}`
	for (let tries = 0; tries < 60; tries++) {
		if (server.exitCode !== null) break
		try {
			await (await fetch(`${base}/robots.txt`)).body?.cancel()
			return { base, stop: () => server.kill() }
		} catch {
			await new Promise((resolve) => setTimeout(resolve, 250))
		}
	}
	server.kill()
	throw new Error(`The built site did not start. Run "npm run build" first.\n${log}`)
}

async function main() {
	const started = Date.now()
	const server = process.argv[2] ? { base: process.argv[2], stop() {} } : await startBuild()
	try {
		const { pages, links, failures } = await checkLinks(server.base, siteSeeds())
		let page
		for (const failure of failures) {
			if (failure.page !== page) console.error(`\n${(page = failure.page)}`)
			console.error(`  ${failure.link}: ${failure.problem}`)
		}
		const seconds = ((Date.now() - started) / 1000).toFixed(1)
		console.log(`\n${failures.length} broken of ${links} internal links on ${pages.length} pages (${seconds} s).`)
		const notice = blogNotice(pages)
		if (notice) console.warn(notice)
		if (failures.length > 0) process.exitCode = 1
	} finally {
		server.stop()
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	main().catch((error) => {
		console.error(error.message)
		process.exitCode = 1
	})
}
