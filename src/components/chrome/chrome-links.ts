import { CTA } from '@/components/site/blocks'
import { LINKEDIN_URL, TEAM_EMAIL } from '@/data/company'

/**
 * The "coming in the next pass" page. Pages not rebuilt yet still link to it;
 * the header and footer never do.
 */
export const PLACEHOLDER_PATH = '/coming-soon'

export type NavLink = { label: string; href: string; links?: readonly NavLink[] }

/**
 * A header item: a plain link, or a group of links behind a drop-down button.
 * `sections` are the path prefixes that make it the current section.
 */
export type NavItem = { key: string; label: string; sections: readonly string[] } & (
	| { href: string }
	| { links: readonly NavLink[] }
)

const SERVICES: readonly NavLink[] = [
	{ label: 'Launch', href: '/services/launch' },
	{ label: 'Grow', href: '/services/grow' },
	{ label: 'Operate', href: '/services/operate' },
]

const PROFESSIONAL: NavLink = { label: 'Professional services', href: '/industries/professional-services' }
const CONTRACTORS: NavLink = { label: 'Contractors and trades', href: '/industries/contractors' }
const STARTUPS: NavLink = { label: 'Entrepreneurs and startups', href: '/industries/startups' }

export const NAV_ITEMS: readonly NavItem[] = [
	{ key: 'services', label: 'Services', sections: ['/services'], links: SERVICES },
	{
		key: 'industries',
		label: 'Industries',
		sections: ['/industries'],
		links: [
			{ label: 'All industries', href: '/industries' },
			{
				...PROFESSIONAL,
				links: [
					{ label: 'Tax and accounting', href: '/industries/tax' },
					{ label: 'Financial services', href: '/industries/financial-services' },
					{ label: 'Consultants', href: '/industries/consultants' },
				],
			},
			CONTRACTORS,
			STARTUPS,
		],
	},
	{ key: 'work', label: 'Our work', sections: ['/our-work', '/use-cases'], href: '/our-work' },
	{ key: 'blog', label: 'Blog', sections: ['/blog'], href: '/blog' },
	{ key: 'about', label: 'About', sections: ['/about'], href: '/about' },
]

export const FOOTER_COLUMNS: ReadonlyArray<{ heading: string; links: readonly NavLink[] }> = [
	{ heading: 'Services', links: SERVICES },
	{ heading: 'Industries', links: [PROFESSIONAL, CONTRACTORS, STARTUPS] },
	{
		heading: 'Company',
		links: [
			{ label: 'Our work', href: '/our-work' },
			{ label: 'Blog', href: '/blog' },
			{ label: 'About', href: '/about' },
		],
	},
	{
		heading: 'Contact',
		links: [
			{ label: TEAM_EMAIL, href: `mailto:${TEAM_EMAIL}` },
			CTA,
			{ label: 'LinkedIn', href: LINKEDIN_URL },
		],
	},
]

export const LEGAL_LINKS: readonly NavLink[] = [
	{ label: 'Legal notice', href: '/legal' },
	{ label: 'Privacy policy', href: '/privacy' },
	{ label: 'Cookie policy', href: '/cookies' },
]

/**
 * `pathname` without its locale segment. Strips it whether or not the locale is
 * the default: statically rendered pages report the proxy's rewritten path
 * (`/en/use-cases/...`).
 */
export function sitePath(pathname: string, locale: string): string {
	const prefix = '/' + locale
	return pathname === prefix || pathname.startsWith(prefix + '/') ? pathname.slice(prefix.length) || '/' : pathname
}

/** The key of the nav item whose section contains `pathname`, or null. */
export function currentNavKey(pathname: string, locale: string): string | null {
	const path = sitePath(pathname, locale)
	const inSection = (section: string) => path === section || path.startsWith(section + '/')
	return NAV_ITEMS.find((item) => item.sections.some(inSection))?.key ?? null
}
