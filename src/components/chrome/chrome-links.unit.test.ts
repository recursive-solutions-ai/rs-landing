import { describe, expect, it } from 'vitest'
import { buildStaticEntries, SITE_URL } from '@/lib/sitemap-shared'
import { FOOTER_LINKS, NAV_LINKS, PLACEHOLDER_PATH, currentNavKey } from './chrome-links'

describe('2027 chrome links', () => {
	it('header nav is Services, Industries, Our work, Resources, About, in that order', () => {
		expect(NAV_LINKS.map((l) => l.label)).toEqual(['Services', 'Industries', 'Our work', 'Resources', 'About'])
	})

	it('every nav link not built in this pass targets the placeholder', () => {
		const byLabel = Object.fromEntries(NAV_LINKS.map((l) => [l.label, l.href]))
		for (const label of ['Services', 'Our work', 'Resources', 'About']) {
			expect(byLabel[label], label).toBe(PLACEHOLDER_PATH)
		}
		expect(byLabel.Industries).toBe('/industries')
	})

	it('footer is Services, Technology, Resources, Blog, Contact, Privacy', () => {
		expect(FOOTER_LINKS.map((l) => l.label)).toEqual(['Services', 'Technology', 'Resources', 'Blog', 'Contact', 'Privacy'])
	})

	it('every footer link not built in this pass targets the placeholder; Contact and Privacy are real', () => {
		const byLabel = Object.fromEntries(FOOTER_LINKS.map((l) => [l.label, l.href]))
		for (const label of ['Services', 'Technology', 'Resources', 'Blog']) {
			expect(byLabel[label], label).toBe(PLACEHOLDER_PATH)
		}
		expect(byLabel.Contact).toBe('/contact')
		expect(byLabel.Privacy).toBe('/privacy')
	})

	it('the placeholder is not in the sitemap', () => {
		const urls = buildStaticEntries().map((e) => e.url)
		expect(urls).not.toContain(`${SITE_URL}${PLACEHOLDER_PATH}`)
		expect(urls.some((u) => u.includes(PLACEHOLDER_PATH))).toBe(false)
	})
})

describe('currentNavKey (which nav item gets aria-current)', () => {
	it.each([
		['/industries', 'Industries'],
		['/industries/contractors', 'Industries'],
		['/industries/', 'Industries'],
		['/use-cases/livecase', 'Our work'],
		['/blog', 'Resources'],
		['/blog/some-post', 'Resources'],
	])('%s -> %s', (pathname, label) => {
		expect(currentNavKey(pathname, 'en')).toBe(NAV_LINKS.find((l) => l.label === label)?.key)
	})

	it.each([
		'/',
		'/contact',
		'/privacy',
		PLACEHOLDER_PATH,
		'/industriesx',
		'/blogger',
		'/how-lucy-works',
		'',
	])('%s -> no current section', (pathname) => {
		expect(currentNavKey(pathname, 'en')).toBeNull()
	})

	it('matches the rewritten /<locale>/... path that statically rendered pages report', () => {
		expect(currentNavKey('/en/use-cases/livecase', 'en')).toBe('work')
		expect(currentNavKey('/en/industries', 'en')).toBe('industries')
		expect(currentNavKey('/en', 'en')).toBeNull()
		expect(currentNavKey(`/en${PLACEHOLDER_PATH}`, 'en')).toBeNull()
	})

	it('strips a secondary locale prefix before matching', () => {
		expect(currentNavKey('/fr/industries/tax', 'fr')).toBe('industries')
		expect(currentNavKey('/fr/blog', 'fr')).toBe('resources')
		expect(currentNavKey('/fr', 'fr')).toBeNull()
		expect(currentNavKey(`/fr${PLACEHOLDER_PATH}`, 'fr')).toBeNull()
	})
})
