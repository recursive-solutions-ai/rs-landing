import type { Metadata } from 'next'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Tax & accounting page (V5.4 prototype copy, AI-urgency line per the
// 2027 spec). Every call to action opens Contact with tax intake preselected.
// noindex and kept out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/industries/tax', locale, {
			title: 'Tax Firm Client Intake | Recursive Solutions',
			description:
				'Know which files are ready. Coordinate intake, outstanding document requests and review queues. Keep sensitive files in the firm\u2019s approved portal.',
		}),
		robots: { index: false, follow: true },
	}
}

const CTA = { label: 'Discuss client intake', href: '/contact?industry=tax' }

export default async function TaxPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				tag: 'Tax & accounting',
				heading: 'Know which files are ready.',
				body: 'Coordinate intake, outstanding document requests and review queues. Keep sensitive files in the firm\u2019s approved portal.',
				cta: CTA,
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			situation={{
				tag: 'How we help \u00b7 Example',
				heading: 'A client uploads one of three missing documents.',
				// Related service pages are not built in this pass: the task links reach the placeholder.
				tasks: [
					{
						title: 'Update the checklist',
						body: 'We set up intake so staff can mark the item received while the document stays in your firm\u2019s portal.',
						link: { label: 'CRM & onboarding', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Narrow the reminder',
						body: 'We configure reminders to list only outstanding items and send clients back to the portal.',
						link: { label: 'Workflow automation', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Prepare the review queue',
						body: 'We check for unresolved questions each morning and flag complete files for your preparer.',
						link: { label: 'Fractional operations', href: PLACEHOLDER_PATH },
					},
				],
			}}
			band={{
				heading: 'Where does intake slow down?',
				urgency:
					'Clients expect intake to feel as easy as online banking. AI can keep each checklist current while your staff decide what is ready.',
				body: 'Tell us which step takes the most chasing. We\u2019ll reply by email with a suggested starting point. Leave out taxpayer details.',
				cta: CTA,
			}}
		/>
	)
}
