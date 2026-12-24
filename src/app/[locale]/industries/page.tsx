import type { Metadata } from 'next'
import craftsman from '@/components/home/images/craftsman-workbench.jpg'
import florist from '@/components/home/images/florist-shop.jpg'
import meeting from '@/components/home/images/office-meeting.jpg'
import { LinkBoxes, type LinkBox } from '@/components/site/LinkBoxes'
import { PageIntro } from '@/components/site/PageIntro'
import { PageFrame, SECTION } from '@/components/site/blocks'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Industries page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries', locale, {
		title: 'Help for Professional Firms, Contractors and Startups',
		description:
			'Choose your business to see where we can help, from the first referral or estimate to onboarding and billing your clients.',
	})
}

const INDUSTRIES: ReadonlyArray<LinkBox> = [
	{
		title: 'Professional services',
		body: 'For tax and accounting firms, financial firms and consultants. A referral lands while you\u2019re with a client. We make sure they hear back and the next step is clear.',
		link: 'Explore Professional services',
		href: '/industries/professional-services',
		image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
	},
	{
		title: 'Contractors and trades',
		body: 'Keep every estimate moving while you\u2019re on site.',
		link: 'Explore Contractors and trades',
		href: '/industries/contractors',
		image: { src: craftsman, alt: 'A craftsman sanding a board at his workbench in a dim workshop' },
	},
	{
		title: 'Entrepreneurs and startups',
		body: 'Get ready to book, onboard and bill your first client.',
		link: 'Explore Entrepreneurs and startups',
		href: '/industries/startups',
		image: { src: florist, alt: 'A florist wrapping a bouquet at the counter of her flower shop' },
	},
]

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<PageFrame>
			<PageIntro
				heading="How we work with small businesses."
				body="Choose your business to see where we can help."
			/>
			<div className={SECTION}>
				<LinkBoxes as="h2" boxes={INDUSTRIES} locale={locale} />
			</div>
		</PageFrame>
	)
}
