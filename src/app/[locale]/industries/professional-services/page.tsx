import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Professional services page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/professional-services', locale, {
		title: 'Referral and First-Call Help for Professional Services',
		description:
			'We help your team acknowledge every referral, identify the service and arrange the next conversation.',
	})
}

export default async function ProfessionalServicesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Make the first conversation easy.',
				body: 'A referral lands while you\u2019re with a client. We help your team acknowledge it, identify the service and arrange the next conversation.',
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			example={{
				heading: 'A new introduction arrives during a client meeting.',
				steps: [
					{
						title: 'Acknowledge the referral',
						body: 'We log the introduction, confirm who will respond and set a reminder for the backup if the consultant is away.',
					},
					{
						title: 'Prepare the first call',
						body: 'We add the prospect\u2019s question to the appointment so they can pick up where the introduction left off.',
					},
					{
						title: 'Answer recurring questions',
						body: 'We turn the questions your team hears most into short website answers you can share before the call.',
					},
				],
			}}
			firms={[
				{
					title: 'Tax and accounting',
					body: 'Coordinate intake, missing documents and review.',
					link: 'See tax and accounting',
					href: '/industries/tax',
				},
				{
					title: 'Financial services',
					body: 'Keep onboarding, reviews and service requests moving.',
					link: 'See financial services',
					href: '/industries/financial-services',
				},
				{
					title: 'Consultants',
					body: 'Get from a good first call to signed work.',
					link: 'See consultants',
					href: '/industries/consultants',
				},
			]}
		/>
	)
}
