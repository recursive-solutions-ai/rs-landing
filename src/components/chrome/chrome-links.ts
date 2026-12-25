import { CTA } from '@/components/site/blocks'

export type NavIcon = 'launch' | 'grow' | 'operate' | 'professional' | 'contractors' | 'startups'

export type NavLink = { label: string; href: string }

/** A link in a drop-down menu: an icon, a name and one line. */
export type MenuLink = NavLink & {
	text: string
	icon: NavIcon
	/** Other pages that belong to this one, so it stays marked while a visitor is on them. */
	covers?: readonly string[]
}

/**
 * A header item: a plain link, or a group of links behind a drop-down button.
 * `sections` are the path prefixes that make it the current section.
 */
export type NavItem = { key: string; label: string; sections: readonly string[] } & (
	{ href: string } | { links: readonly MenuLink[]; all?: NavLink }
)

const SERVICES: readonly MenuLink[] = [
	{ label: 'Launch', href: '/services/launch', text: 'Open a new business or add a service.', icon: 'launch' },
	{ label: 'Grow', href: '/services/grow', text: 'Get found by more of the right people.', icon: 'grow' },
	{ label: 'Operate', href: '/services/operate', text: 'Set up the work behind the scenes.', icon: 'operate' },
]

const INDUSTRIES: readonly MenuLink[] = [
	{
		label: 'Professional services',
		href: '/industries/professional-services',
		text: 'Tax, financial and consulting firms.',
		icon: 'professional',
		covers: ['/industries/tax', '/industries/financial-services', '/industries/consultants'],
	},
	{ label: 'Contractors and trades', href: '/industries/contractors', text: 'Keep every estimate moving.', icon: 'contractors' },
	{ label: 'Entrepreneurs and startups', href: '/industries/startups', text: 'Get ready for your first client.', icon: 'startups' },
]

export const NAV_ITEMS: readonly NavItem[] = [
	{ key: 'services', label: 'Services', sections: ['/services'], links: SERVICES },
	{
		key: 'industries',
		label: 'Industries',
		sections: ['/industries'],
		links: INDUSTRIES,
		all: { label: 'Industries overview', href: '/industries' },
	},
	{ key: 'work', label: 'Our work', sections: ['/our-work', '/use-cases'], href: '/our-work' },
	{ key: 'blog', label: 'Blog', sections: ['/blog'], href: '/blog' },
	{ key: 'about', label: 'About', sections: ['/about'], href: '/about' },
]

export const FOOTER_COLUMNS: ReadonlyArray<{ heading: string; links: readonly NavLink[] }> = [
	{ heading: 'Services', links: SERVICES },
	{ heading: 'Industries', links: INDUSTRIES },
	{
		heading: 'Company',
		links: [
			{ label: 'Our work', href: '/our-work' },
			{ label: 'Blog', href: '/blog' },
			{ label: 'About', href: '/about' },
			{ label: 'Contact', href: CTA.href },
		],
	},
]

export const LEGAL_LINKS: readonly NavLink[] = [
	{ label: 'Terms of Service', href: '/legal' },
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
