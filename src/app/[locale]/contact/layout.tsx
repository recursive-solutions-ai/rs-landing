import type { Metadata } from 'next'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 redesign Contact: noindex and out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/contact', locale, {
			title: 'Contact | Recursive Solutions',
			description:
				'Tell us about one task that keeps landing back on your desk. Send a short inquiry and Jake will follow up by email.',
		}),
		robots: { index: false, follow: true },
	}
}

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return children
}
