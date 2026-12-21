import type { Metadata } from 'next'
import { EstimateFollowUpForm } from '@/components/estimate/EstimateFollowUpForm'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 estimate follow-up offer (V5.4 prototype copy): the worked example comes
// before the form. The form runs in the inquiry module's mode (preview unless
// switched): nothing here calls Lucy or the Growth Engine, and we never
// contact the contractor's customer. noindex and kept out of STATIC_PAGES
// (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata('/estimate-follow-up', locale, {
			title: 'Free Quote Follow-Up Messages | Recursive Solutions',
			description:
				'Sent a quote and heard nothing? Get two messages you can copy, a day to send each one and a clear point to stop. We never contact your customer.',
		}),
		robots: { index: false, follow: true },
	}
}

const MESSAGES = [
	{
		when: 'Next Monday',
		text: 'Have you had a chance to look over the fence quote? I can walk you through the gate options if that would help.',
	},
	{
		when: 'Friday, only if there\u2019s no reply',
		text: 'Would you like me to keep the quote open, revisit the scope or close it for now?',
	},
] as const

export default function EstimateFollowUpPage() {
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<section className="mx-auto grid w-full max-w-[1360px] gap-[30px] px-[max(1rem,6vw)] py-[clamp(3.5rem,7vw,7.75rem)] min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]">
				<div className="min-w-0">
					<p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] text-primary before:h-0.5 before:w-[30px] before:shrink-0 before:bg-current md:text-xs">
						Free for contractors and trades
					</p>
					<h1 className="mt-5 max-w-[14ch] text-[clamp(2.25rem,5.3vw,5.625rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance">
						Sent a quote and heard nothing?
					</h1>
					<p className="mt-6 max-w-[52ch] text-lg">
						Get two messages you can copy, a day to send each one and a clear point to stop.{' '}
						<strong>We never contact your customer.</strong>
					</p>
					<h2 className="mt-10 text-[clamp(1.75rem,2.7vw,2.875rem)] font-semibold leading-tight tracking-tight">
						Example &middot; Fence installation
					</h2>
					<p className="mt-4 max-w-[52ch]">You sent a quote Monday. The homeowner asked for a week to decide.</p>
					<ol className="mt-2 max-w-[52ch]">
						{MESSAGES.map((m) => (
							<li key={m.when} className="mt-4 border-l-4 border-primary pl-4">
								<strong className="block">{m.when}</strong>
								&ldquo;{m.text}&rdquo;
							</li>
						))}
					</ol>
					<p className="mt-5 max-w-[52ch]">Stop after that. If they respond at any point, let the estimator take over.</p>
				</div>
				<EstimateFollowUpForm />
			</section>
		</div>
	)
}
