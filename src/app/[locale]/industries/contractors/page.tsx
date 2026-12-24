import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import craftsman from '@/components/home/images/craftsman-workbench.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Contractors and trades page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/contractors', locale, {
		title: 'Estimate Follow-Up and Website Help for Contractors',
		description:
			'Keep every estimate moving while you\u2019re on site, from the first request to the deposit and the handoff to the crew.',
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
			example={{
				heading: 'A homeowner wants to change the scope.',
				steps: [
					{
						title: 'Pause the reminders',
						body: 'We route the reply to the estimator and stop the old follow-up schedule while the price changes.',
					},
					{
						title: 'Check the deposit request',
						body: 'We match the deposit request to the accepted quote and flag any difference for your office.',
					},
					{
						title: 'Hand the job to the crew',
						body: 'We connect your estimating and scheduling tools so the crew gets the approved scope without retyping it.',
					},
				],
			}}
			setup={[
				{ title: 'Grow', body: 'A website that shows the jobs you do, the area you cover and how to ask for an estimate.' },
				{ title: 'Operate', body: 'Estimate requests, reminders, deposits and the handoff to the crew.' },
			]}
			questions={[
				{
					title: 'Will customers get reminders after they\u2019ve answered?',
					body: 'No. We set the reminders to pause when a customer replies.',
				},
				{
					title: 'Can we keep the software we use now?',
					body: 'In most cases, yes. We start with what you have and connect it where we can.',
				},
			]}
		/>
	)
}
