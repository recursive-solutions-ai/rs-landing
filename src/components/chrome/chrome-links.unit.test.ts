import { describe, expect, it } from 'vitest'
import { buildStaticEntries, SITE_URL } from '@/lib/sitemap-shared'
import { FOOTER_COLUMNS, LEGAL_LINKS, NAV_ITEMS, PLACEHOLDER_PATH, currentNavKey, sitePath, type NavLink } from './chrome-links'

/** Label and address of each link, nested links indented by one step. */
function outline(links: readonly NavLink[], depth = 0): string[] {
	return links.flatMap((l) => [`${'  '.repeat(depth)}${l.label} ${l.href}`, ...outline(l.links ?? [], depth + 1)])
}

const group = (key: string) => {
	const item = NAV_ITEMS.find((i) => i.key === key)
	return item && 'links' in item ? outline(item.links) : null
}

describe('2027 chrome links', () => {
	it('header items follow the brief: Services, Industries, Our work, Blog, About', () => {
		expect(NAV_ITEMS.map((i) => i.label)).toEqual(['Services', 'Industries', 'Our work', 'Blog', 'About'])
	})

	it('Services opens Launch, Grow, Operate', () => {
		expect(group('services')).toEqual(['Launch /services/launch', 'Grow /services/grow', 'Operate /services/operate'])
	})

	it('Industries opens the hub and the three industries, with three kinds of firm under Professional services', () => {
		expect(group('industries')).toEqual([
			'All industries /industries',
			'Professional services /industries/professional-services',
			'  Tax and accounting /industries/tax',
			'  Financial services /industries/financial-services',
			'  Consultants /industries/consultants',
			'Contractors and trades /industries/contractors',
			'Entrepreneurs and startups /industries/startups',
		])
	})

	it('Our work, Blog and About are plain links', () => {
		expect(NAV_ITEMS.flatMap((i) => ('href' in i ? [i.href] : []))).toEqual(['/our-work', '/blog', '/about'])
	})

	it('footer columns and legal row follow the brief', () => {
		expect(FOOTER_COLUMNS.map((c) => [c.heading, ...outline(c.links)])).toEqual([
			['Services', 'Launch /services/launch', 'Grow /services/grow', 'Operate /services/operate'],
			[
				'Industries',
				'Professional services /industries/professional-services',
				'Contractors and trades /industries/contractors',
				'Entrepreneurs and startups /industries/startups',
			],
			['Company', 'Our work /our-work', 'Blog /blog', 'About /about'],
			[
				'Contact',
				'team@recursive-solutions.com mailto:team@recursive-solutions.com',
				'Talk to our team /contact',
				'LinkedIn https://www.linkedin.com/company/recursive-solutions-ai/',
			],
		])
		expect(outline(LEGAL_LINKS)).toEqual(['Legal notice /legal', 'Privacy policy /privacy', 'Cookie policy /cookies'])
	})

	it('nothing in the header or footer points to the placeholder', () => {
		expect(JSON.stringify([NAV_ITEMS, FOOTER_COLUMNS, LEGAL_LINKS])).not.toContain(PLACEHOLDER_PATH)
	})

	it('the placeholder is not in the sitemap', () => {
		const urls = buildStaticEntries().map((e) => e.url)
		expect(urls).not.toContain(`${SITE_URL}${PLACEHOLDER_PATH}`)
		expect(urls.some((u) => u.includes(PLACEHOLDER_PATH))).toBe(false)
	})
})

describe('sitePath (the address without its locale segment)', () => {
	it.each([
		['/', 'en', '/'],
		['/en', 'en', '/'],
		['/en/industries', 'en', '/industries'],
		['/fr/blog', 'fr', '/blog'],
		['/energy', 'en', '/energy'],
		['/blog', 'en', '/blog'],
	])('%s (%s) -> %s', (pathname, locale, path) => {
		expect(sitePath(pathname, locale)).toBe(path)
	})
})

describe('currentNavKey (which nav item is the current section)', () => {
	it.each([
		['/services/launch', 'services'],
		['/services/operate', 'services'],
		['/industries', 'industries'],
		['/industries/', 'industries'],
		['/industries/contractors', 'industries'],
		['/industries/tax', 'industries'],
		['/industries/financial-services', 'industries'],
		['/our-work', 'work'],
		['/use-cases/livecase', 'work'],
		['/blog', 'blog'],
		['/blog/some-post', 'blog'],
		['/blog/topic/seo', 'blog'],
		['/about', 'about'],
	])('%s -> %s', (pathname, key) => {
		expect(currentNavKey(pathname, 'en')).toBe(key)
	})

	it.each([
		'/',
		'/contact',
		'/privacy',
		PLACEHOLDER_PATH,
		'/industriesx',
		'/blogger',
		'/about-us',
		'',
	])('%s -> no current section', (pathname) => {
		expect(currentNavKey(pathname, 'en')).toBeNull()
	})

	it('matches the rewritten /<locale>/... path that statically rendered pages report', () => {
		expect(currentNavKey('/en/use-cases/livecase', 'en')).toBe('work')
		expect(currentNavKey('/en/services/grow', 'en')).toBe('services')
		expect(currentNavKey('/en', 'en')).toBeNull()
	})

	it('strips a secondary locale prefix before matching', () => {
		expect(currentNavKey('/fr/industries/tax', 'fr')).toBe('industries')
		expect(currentNavKey('/fr/blog', 'fr')).toBe('blog')
		expect(currentNavKey('/fr', 'fr')).toBeNull()
	})
})
