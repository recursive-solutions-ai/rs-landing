import type { Metadata } from 'next'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Professional services page (V5.4 prototype copy, AI-urgency line per the
// 2027 spec). Every call to action goes to the referral review offer.
// noindex and kept out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/industries/professional-services', locale, {
			title: 'Professional Services Referrals | Recursive Solutions',
			description:
				'Make the first conversation easy. When a referral lands while you\u2019re with a client, we help your team acknowledge it and set up the next call.',
		}),
		robots: { index: false, follow: true },
	}
}

const CTA = { label: 'Get a free referral review', href: '/referral-review' }

export default async function ProfessionalServicesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				tag: 'Professional services',
				heading: 'Make the first conversation easy.',
				body: 'A referral lands while you\u2019re with a client. We help your team acknowledge it, identify the service and arrange the next conversation.',
				cta: CTA,
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			situation={{
				tag: 'How we help \u00b7 Example',
				heading: 'A new introduction arrives during a client meeting.',
				// Related service pages are not built in this pass: the task links reach the placeholder.
				tasks: [
					{
						title: 'Acknowledge the referral',
						body: 'We log the introduction, confirm who will respond and set a reminder for the backup if the consultant is away.',
						link: { label: 'Sales follow-up', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Prepare the first call',
						body: 'We add the prospect\u2019s question to the appointment so they can pick up where the introduction left off.',
						link: { label: 'CRM & onboarding', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Answer recurring questions',
						body: 'We turn the questions your team hears most into short website answers you can share before the call.',
						link: { label: 'Content & publishing', href: PLACEHOLDER_PATH },
					},
				],
			}}
			band={{
				heading: 'What does a referral see first?',
				urgency:
					'Referred prospects expect a personal reply the same day. AI can prepare it so you can send it between meetings.',
				body: 'Send your website and the service people ask about. We\u2019ll email three changes, a sample reply and a backup plan.',
				cta: CTA,
			}}
		/>
	)
}
