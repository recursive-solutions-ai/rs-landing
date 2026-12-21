import type { Metadata } from 'next'
import Link from 'next/link'
import { InquiryPageFrame } from '@/components/inquiry/InquiryPageFrame'
import { ReferralReviewForm } from '@/components/referral/ReferralReviewForm'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 referral review offer (V5.4 prototype copy). The form runs in the
// inquiry module's mode (preview unless switched): nothing here calls Lucy or
// the Growth Engine. Visitors without a website are sent to Contact. noindex
// and kept out of STATIC_PAGES (sitemap) until the cutover.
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

const MORE =
	'mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-sm border-b border-current font-bold hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export default async function ReferralReviewPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<InquiryPageFrame eyebrow="Free referral review" heading="Make the next step easy for a referral." form={<ReferralReviewForm />}>
			<p className="mt-6 max-w-[52ch] text-lg">
				We&rsquo;ll walk through your website as a referred prospect and flag where the next step is unclear.
			</p>
			<Link href={localizedPath('/contact', locale)} className={MORE}>
				No website yet? Tell us about your project <span aria-hidden="true">{'\u2192'}</span>
			</Link>
			<h2 className="mt-10 text-[clamp(1.75rem,2.7vw,2.875rem)] font-semibold leading-tight tracking-tight">Example</h2>
			<p className="mt-4 max-w-[52ch]">
				A consultant&rsquo;s contact page asks people to choose from ten departments. Start with a single &ldquo;Discuss a
				project&rdquo; button and route the reply to a named backup when the consultant is away.
			</p>
		</InquiryPageFrame>
	)
}
