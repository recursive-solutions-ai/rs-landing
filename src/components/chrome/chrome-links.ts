/**
 * The one "coming in the next pass" page. Every 2027 link whose page is not
 * built yet (Services, Grow, Operate, Launch and their service pages, Our
 * work, Resources, About, Technology, Blog, Advisors, Startups) points here.
 */
export const PLACEHOLDER_PATH = '/coming-soon'

export type ChromeLink = { label: string; href: string }

/**
 * Header nav. `sections` are the path prefixes that make an item the current
 * section (`aria-current="page"`). Items whose page is the placeholder still
 * claim the legacy pages that belong to them (case studies, the blog).
 */
export const NAV_LINKS: ReadonlyArray<ChromeLink & { key: string; sections: string[] }> = [
	{ key: 'services', label: 'Services', href: PLACEHOLDER_PATH, sections: [] },
	{ key: 'industries', label: 'Industries', href: '/industries', sections: ['/industries'] },
	{ key: 'work', label: 'Our work', href: PLACEHOLDER_PATH, sections: ['/use-cases'] },
	{ key: 'resources', label: 'Resources', href: PLACEHOLDER_PATH, sections: ['/blog'] },
	{ key: 'about', label: 'About', href: PLACEHOLDER_PATH, sections: [] },
]

/** Footer links, after the "Recursive Solutions" name and before "Back to top". */
export const FOOTER_LINKS: ReadonlyArray<ChromeLink> = [
	{ label: 'Services', href: PLACEHOLDER_PATH },
	{ label: 'Technology', href: PLACEHOLDER_PATH },
	{ label: 'Resources', href: PLACEHOLDER_PATH },
	{ label: 'Blog', href: PLACEHOLDER_PATH },
	{ label: 'Contact', href: '/contact' },
	{ label: 'Privacy', href: '/privacy' },
]

/**
 * The key of the nav item whose section contains `pathname`, or null.
 * Strips the locale segment whether or not it is the default: statically
 * rendered pages report the proxy's rewritten path (`/en/use-cases/...`).
 */
export function currentNavKey(pathname: string, locale: string): string | null {
	const prefix = '/' + locale
	let path = pathname === prefix || pathname.startsWith(prefix + '/') ? pathname.slice(prefix.length) : pathname
	path = path.replace(/\/+$/, '') || '/'
	for (const link of NAV_LINKS) {
		if (link.sections.some((s) => path === s || path.startsWith(`${s}/`))) return link.key
	}
	return null
}
