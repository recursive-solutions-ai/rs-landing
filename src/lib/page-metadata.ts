import { socialImageMetadata } from '@/lib/social-image'
import type { Metadata } from 'next'
import { INDEX_2027_PAGES } from '@/lib/indexing-switch'
import { PAGES_2027, TOPIC_PATH_2027, buildUrl } from '@/lib/sitemap-shared'

/** The robots rule for a page in `PAGES_2027` or a blog topic page, set by the indexing switch; undefined for every other page. */
export function robotsFor(path: string): Metadata['robots'] {
	return PAGES_2027.includes(path) || path.startsWith(TOPIC_PATH_2027) ? { index: INDEX_2027_PAGES, follow: true } : undefined
}

/**
 * Build a self-referencing canonical for a page.
 *
 * Use this from a `layout.tsx` for pages that are `'use client'` components
 * (which cannot export `metadata`/`generateMetadata` themselves). The canonical
 * always points at the page's own URL as `buildUrl` renders it — bare for the
 * default language, prefixed for secondary ones — matching the internal links
 * and the sitemap. Pages in `PAGES_2027` also get their robots rule here.
 */
export function canonicalMetadata(
	path: string,
	locale: string,
	opts?: { title?: string; description?: string; type?: 'article' },
): Metadata {
	const social = socialImageMetadata(opts?.title)
	const robots = robotsFor(path)
	return {
		...social,
		...(robots ? { robots } : {}),
		...(opts?.title ? { title: opts.title } : {}),
		...(opts?.description ? { description: opts.description } : {}),
		alternates: {
			canonical: buildUrl(path, locale),
		},
		...(opts?.title || opts?.description
			? {
					openGraph: {
						...social.openGraph,
						...(opts?.title ? { title: opts.title } : {}),
						...(opts?.description ? { description: opts.description } : {}),
						url: buildUrl(path, locale),
						...(opts?.type ? { type: opts.type } : {}),
					},
				}
			: {}),
	}
}
