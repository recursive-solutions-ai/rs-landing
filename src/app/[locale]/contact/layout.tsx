import type { Metadata } from 'next'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/contact', locale, {
		title: 'Talk to Our Team: Recursive Solutions',
		description: 'Tell us what\u2019s on your plate. Our team replies within one business day.',
	})
}

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return children
}
