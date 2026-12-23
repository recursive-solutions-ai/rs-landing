import type { Metadata } from 'next'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { IndustryPage } from '@/components/industries/IndustryPage'
import craftsman from '@/components/home/images/craftsman-workbench.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Contractors & trades page (V5.4 prototype copy).
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/contractors', locale, {
		title: 'Estimate Follow-Up for Contractors | Recursive Solutions',
		description:
			'Keep quotes moving while you\u2019re on site. Give every estimate a decision date, a reply owner and a clear stopping point.',
	})
}

export default async function ContractorsPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Keep quotes moving while you\u2019re on site.',
				body: 'Give every estimate a decision date, a reply owner and a clear stopping point.',
				image: { src: craftsman, alt: 'A craftsman sanding a board at his workbench in a dim workshop' },
			}}
			situation={{
				heading: 'A homeowner wants to change the scope.',
				// Related service pages are not built in this pass: the task links reach the placeholder.
				tasks: [
					{
						title: 'Pause the reminders',
						body: 'We route the reply to the estimator and stop the old follow-up schedule while the price changes.',
						link: { label: 'Sales follow-up', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Check the deposit request',
						body: 'We match the deposit request to the accepted quote and flag any difference for your office.',
						link: { label: 'Billing & administration', href: PLACEHOLDER_PATH },
					},
					{
						title: 'Hand the job to the crew',
						body: 'We connect your estimating and scheduling tools so the crew gets the approved scope without retyping it.',
						link: { label: 'Workflow automation', href: PLACEHOLDER_PATH },
					},
				],
			}}
		/>
	)
}
