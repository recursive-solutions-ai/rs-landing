import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Tax and accounting page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/tax', locale, {
		title: 'Intake, Billing and Marketing Help for Tax and Accounting Firms',
		description: 'We set up intake, reminders, invoices and a website that helps clients find your firm.',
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
			setup={[
				{ title: 'Grow', body: 'A website and blog built around what your clients search for. You approve what goes out.' },
				{ title: 'Operate', body: 'Intake, engagement letters, invoices and reminders that run in the right order.' },
			]}
			result={{
				study: CASE_STUDIES.roadmapTax,
				after: 'at a tax strategy firm',
				link: 'See the Roadmap project',
			}}
			questions={[
				{
					title: 'Do you prepare returns or give tax advice?',
					body: 'No. We set up the systems around the work. Your firm makes every tax decision.',
				},
				{
					title: 'Where do client documents go?',
					body: 'They stay in your firm\u2019s approved portal.',
				},
			]}
			parent={{ label: 'Back to Professional services', href: '/industries/professional-services' }}
		/>
	)
}
