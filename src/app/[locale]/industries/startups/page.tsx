import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import florist from '@/components/home/images/florist-shop.jpg'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Entrepreneurs and startups page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/startups', locale, {
		title: 'Website, Booking and Billing Setup for New Businesses',
		description: 'Define your services, launch your website and set up the software to book, onboard and bill your first client.',
	})
}

export default async function StartupsPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Be ready for your first client.',
				body: 'Define your services, launch your website and set up the software to book, onboard and bill.',
				image: { src: florist, alt: 'A florist wrapping a bouquet at the counter of her flower shop' },
			}}
			example={{
				heading: 'Someone wants to hire you this week.',
				steps: [
					{
						title: 'Confirm the booking',
						body: 'We set up scheduling so they get a time and know what happens next.',
					},
					{
						title: 'Send the agreement',
						body: 'We connect your agreement so it goes out with the right name and services.',
					},
					{
						title: 'Collect the first payment',
						body: 'We set up invoicing so you get paid without chasing.',
					},
				],
			}}
			setup={[
				{ title: 'Launch', body: 'Your services, your website and the software to run them.' },
				{ title: 'Grow', body: 'The first blog posts and social content, once you\u2019re ready for more clients.' },
			]}
			result={{
				study: CASE_STUDIES.myLittleParis,
				after: 'for a family café after we rebuilt its website',
				link: 'See the café project',
			}}
			questions={[
				{
					title: 'What should I set up first?',
					body: 'What you sell, a way to reach you and a way to get paid. The rest can wait until you have clients.',
				},
				{
					title: 'Do I need a lot of software?',
					body: 'No. We help you pick the few tools you need and skip the rest.',
				},
			]}
		/>
	)
}
