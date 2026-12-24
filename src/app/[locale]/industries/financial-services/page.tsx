import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Financial services page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/financial-services', locale, {
		title: 'Client Onboarding and Marketing Help for Financial Firms',
		description: 'Keep onboarding, reviews and service requests moving, with your firm\u2019s review built in.',
	})
}

export default async function FinancialServicesPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Keep every client\u2019s next step moving.',
				body: 'Organize onboarding, reviews and service requests so nothing waits on someone\u2019s memory.',
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			example={{
				heading: 'A client agrees to move an account to your firm.',
				steps: [
					{
						title: 'Start the checklist',
						body: 'We set up the workflow so every step has an owner and a due date.',
					},
					{
						title: 'Follow up on what\u2019s missing',
						body: 'We set reminders for the forms and signatures still outstanding.',
					},
					{
						title: 'Prepare the next review',
						body: 'We set up a short list of open items for the advisor before the meeting.',
					},
				],
			}}
			setup={[
				{ title: 'Grow', body: 'A website and blog in plain English, with your firm\u2019s review built in before anything is published.' },
				{ title: 'Operate', body: 'Onboarding, service requests and client reviews tracked in one place.' },
			]}
			questions={[
				{
					title: 'Do you give investment advice?',
					body: 'No. We set up how the work moves. Your advisors make the recommendations.',
				},
				{
					title: 'Who handles compliance?',
					body: 'Your firm does. We build your review step into the process so nothing goes out without it.',
				},
			]}
			parent={{ label: 'Back to Professional services', href: '/industries/professional-services' }}
		/>
	)
}
