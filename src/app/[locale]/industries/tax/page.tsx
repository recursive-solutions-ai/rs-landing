import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Tax & accounting page (V5.4 prototype copy).
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/tax', locale, {
		title: 'Tax Firm Client Intake | Recursive Solutions',
		description:
			'Know which files are ready. Coordinate intake, outstanding document requests and review queues. Keep sensitive files in the firm\u2019s approved portal.',
	})
}

export default async function TaxPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Know which files are ready.',
				body: 'Coordinate intake, outstanding document requests and review queues. Keep sensitive files in the firm\u2019s approved portal.',
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			example={{
				heading: 'A client uploads one of three missing documents.',
				steps: [
					{
						title: 'Update the checklist',
						body: 'We set up intake so staff can mark the item received while the document stays in your firm\u2019s portal.',
					},
					{
						title: 'Narrow the reminder',
						body: 'We configure reminders to list only outstanding items and send clients back to the portal.',
					},
					{
						title: 'Prepare the review queue',
						body: 'We check for unresolved questions each morning and flag complete files for your preparer.',
					},
				],
			}}
		/>
	)
}
