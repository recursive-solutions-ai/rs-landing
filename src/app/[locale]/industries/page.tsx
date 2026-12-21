import type { Metadata } from 'next'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { IndustryIntro, IndustryList, type IndustryListItem } from '@/components/industries/IndustryPage'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Industries hub (V5.4 prototype copy, in its order). noindex and kept
// out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/industries', locale, {
			title: 'Industries | Recursive Solutions',
			description:
				'How we work with small businesses: contractors and trades, professional services, tax and accounting firms, financial advisors and startups.',
		}),
		robots: { index: false, follow: true },
	}
}

// Financial advisors and Startups have no page in this pass: they reach the placeholder.
const INDUSTRIES: ReadonlyArray<IndustryListItem> = [
	{
		title: 'Professional services',
		body: 'A referral lands while you\u2019re with a client. We help your team acknowledge it, identify the service and arrange the next conversation.',
		link: { label: 'Explore Professional services', href: '/industries/professional-services' },
	},
	{
		title: 'Contractors & trades',
		body: 'Give every estimate a decision date, a reply owner and a clear stopping point.',
		link: { label: 'Explore Contractors & trades', href: '/industries/contractors' },
	},
	{
		title: 'Tax & accounting',
		body: 'Coordinate intake, outstanding document requests and review queues. Keep sensitive files in the firm\u2019s approved portal.',
		link: { label: 'Explore Tax & accounting', href: '/industries/tax' },
	},
	{
		title: 'Financial advisors',
		body: 'Organize next steps, assign service requests and prepare follow-up drafts for review through your firm\u2019s approved process.',
		link: { label: 'Explore Financial advisors', href: PLACEHOLDER_PATH },
	},
	{
		title: 'Entrepreneurs & startups',
		body: 'Start with one offer, a site that explains it and a way to book, onboard and bill your first client.',
		link: { label: 'Explore Entrepreneurs & startups', href: PLACEHOLDER_PATH },
	},
]

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<IndustryIntro
				tag="Industries"
				heading="How we work with small businesses."
				body="Choose your industry to see the work we can take on, from following up on estimates to coordinating tax season intake."
				locale={locale}
			/>
			<IndustryList id="industries-list" tag="Who we help" heading="Choose your business" items={INDUSTRIES} locale={locale} />
		</div>
	)
}
