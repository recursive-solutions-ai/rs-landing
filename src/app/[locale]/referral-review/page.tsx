import type { Metadata } from 'next'
import Link from 'next/link'
import { InquiryPageFrame } from '@/components/inquiry/InquiryPageFrame'
import { ReferralReviewForm } from '@/components/referral/ReferralReviewForm'
import { H3, LEAD, TEXT_LINK } from '@/components/site/blocks'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 referral review offer (V5.4 prototype copy). The form runs in the
// inquiry module's mode (preview unless switched): nothing here calls Lucy or
// the Growth Engine. Visitors without a website are sent to Contact. Never
// indexed: the page is deleted before launch, so the indexing switch skips it.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/referral-review', locale, {
			title: 'Free Referral Review | Recursive Solutions',
			description:
				'We\u2019ll walk through your website as a referred prospect and email three changes, a sample reply and a plan for covering busy days.',
		}),
		robots: { index: false, follow: true },
	}
}

export default async function ReferralReviewPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<InquiryPageFrame heading="Make the next step easy for a referral." form={<ReferralReviewForm />}>
			<p className={`${LEAD} mt-6`}>
				We&rsquo;ll walk through your website as a referred prospect and flag where the next step is unclear.
			</p>
			<Link href={localizedPath('/contact', locale)} className={`${TEXT_LINK.light} mt-6`}>
				No website yet? Tell us about your project
			</Link>
			<h2 className={`${H3} mt-10`}>Example</h2>
			<p className="mt-4 max-w-[52ch]">
				A consultant&rsquo;s contact page asks people to choose from ten departments. Start with a single &ldquo;Discuss a
				project&rdquo; button and route the reply to a named backup when the consultant is away.
			</p>
		</InquiryPageFrame>
	)
}
