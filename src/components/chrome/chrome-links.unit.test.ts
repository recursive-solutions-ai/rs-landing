import { describe, expect, it } from 'vitest'
import { FOOTER_COLUMNS, LEGAL_LINKS, NAV_ITEMS, currentNavKey, sitePath, type NavLink } from './chrome-links'

/** Label and address of each link. */
const outline = (links: readonly NavLink[]) => links.map((l) => `${l.label} ${l.href}`)

const group = (key: string) => {
	const item = NAV_ITEMS.find((i) => i.key === key)
	return item && 'links' in item ? outline([...item.links, ...(item.all ? [item.all] : [])]) : null
}

describe('2027 chrome links', () => {
	it('header items follow the brief: Services, Industries, Our work, Blog, About', () => {
		expect(NAV_ITEMS.map((i) => i.label)).toEqual(['Services', 'Industries', 'Our work', 'Blog', 'About'])
	})

	it('Services opens Launch, Grow, Operate', () => {
		expect(group('services')).toEqual(['Launch /services/launch', 'Grow /services/grow', 'Operate /services/operate'])
	})

	it('Industries opens the three industries, then the overview', () => {
		expect(group('industries')).toEqual([
			'Professional services /industries/professional-services',
			'Contractors and trades /industries/contractors',
			'Entrepreneurs and startups /industries/startups',
			'Industries overview /industries',
		])
	})

	it('the three kinds of firm count as Professional services in the menu', () => {
		const item = NAV_ITEMS.find((i) => i.key === 'industries')
		const covers = item && 'links' in item ? item.links.flatMap((l) => (l.covers ? [[l.label, ...l.covers]] : [])) : []
		expect(covers).toEqual([['Professional services', '/industries/tax', '/industries/financial-services', '/industries/consultants']])
	})

	it('Our work, Blog and About are plain links', () => {
		expect(NAV_ITEMS.flatMap((i) => ('href' in i ? [i.href] : []))).toEqual(['/our-work', '/blog', '/about'])
	})

	it('footer columns and legal row follow the approved design', () => {
		expect(FOOTER_COLUMNS.map((c) => [c.heading, ...outline(c.links)])).toEqual([
			['Services', 'Launch /services/launch', 'Grow /services/grow', 'Operate /services/operate'],
			[
				'Industries',
				'Professional services /industries/professional-services',
				'Contractors and trades /industries/contractors',
				'Entrepreneurs and startups /industries/startups',
			],
			['Company', 'Our work /our-work', 'Blog /blog', 'About /about', 'Contact /contact'],
		])
		expect(outline(LEGAL_LINKS)).toEqual(['Terms of Service /legal', 'Privacy policy /privacy', 'Cookie policy /cookies'])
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

	it.each(['/', '/contact', '/privacy', '/industriesx', '/blogger', '/about-us', ''])('%s -> no current section', (pathname) => {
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
