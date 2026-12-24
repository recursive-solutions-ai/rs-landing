import type { Metadata } from 'next'
import { IndustryPage } from '@/components/industries/IndustryPage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Consultants page, worded as section 7 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/industries/consultants', locale, {
		title: 'Proposals, Onboarding and Marketing Help for Consultants',
		description: 'Get from a good first call to signed work, and start every client the same way.',
	})
}

export default async function ConsultantsPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<IndustryPage
			locale={locale}
			intro={{
				heading: 'Get from a good first call to signed work.',
				body: 'Keep proposals moving and start new clients the same way every time.',
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			example={{
				heading: 'Someone asks for a proposal after a good first call.',
				steps: [
					{
						title: 'Send the proposal',
						body: 'We set up a template from your services, so you only change the details.',
					},
					{
						title: 'Follow up on time',
						body: 'We set a reminder for the day you want to check in.',
					},
					{
						title: 'Start the work',
						body: 'We connect the steps so the agreement, the invoice and the first meeting follow each other.',
					},
				],
			}}
			setup={[
				{ title: 'Launch', body: 'A website that explains what you do to someone who was just told to call you.' },
				{ title: 'Grow', body: 'Blog and social content built on the questions your clients ask.' },
				{ title: 'Operate', body: 'Proposals, agreements, invoices and scheduling that work together.' },
			]}
			questions={[
				{
					title: 'Do we have to change our software?',
					body: 'Not by default. We start with what you have and connect it where we can.',
				},
				{
					title: 'What if we only need one thing fixed?',
					body: 'That\u2019s a project. We agree on scope and price before we start.',
				},
			]}
			parent={{ label: 'Back to Professional services', href: '/industries/professional-services' }}
		/>
	)
}
