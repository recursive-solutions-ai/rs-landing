import type { Metadata } from 'next'
import { ServicePage } from '@/components/services/ServicePage'
import plans from '@/components/home/images/architect-plans.jpg'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/services/operate', locale, {
		title: 'Onboarding, Scheduling, Billing and Reporting Setup',
		description: 'We set up and connect the systems behind your work so everyone uses the same information.',
	})
}

export default async function OperatePage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<ServicePage
			locale={locale}
			intro={{
				heading: 'Set up the work so it doesn\u2019t depend on you.',
				body: 'We build the systems. Your team stays in charge of the decisions.',
				image: { src: plans, alt: 'Hands drafting a floor plan with a ruler on a desk covered in building drawings' },
			}}
			included={[
				{ title: 'Onboarding', body: 'New clients get the right steps in the right order.' },
				{ title: 'Scheduling', body: 'Bookings, confirmations and reminders go out without anyone sending them.' },
				{ title: 'Billing', body: 'Invoices, reminders and failed payments are tracked, and a person is flagged when one needs attention.' },
				{ title: 'Reporting', body: 'Daily, weekly and monthly reports build themselves.' },
				{ title: 'Custom tools', body: 'When software off the shelf doesn\u2019t fit, we build what you need.' },
			]}
			result={{
				study: CASE_STUDIES.roadmapTax,
				link: 'See the Roadmap project',
			}}
		/>
	)
}
