import type { Metadata } from 'next'
import Link from 'next/link'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

// The one target for every 2027 link whose page is not built in this pass.
// noindex and kept out of STATIC_PAGES (sitemap) until the cutover.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return {
		...canonicalMetadata(PLACEHOLDER_PATH, locale, {
			title: 'Coming in the next pass | Recursive Solutions',
			description:
				'This part of the new Recursive Solutions site is coming in the next pass. Start from the homepage or talk to our team.',
		}),
		robots: { index: false, follow: true },
	}
}

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export default async function ComingSoonPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		// Fills the viewport below the header so no legacy page background shows above the footer.
		<div data-theme="rs-2027" className="flex min-h-[calc(100svh-4rem)] bg-base-100 text-base-content">
			<section className="mx-auto flex w-full max-w-[1360px] flex-col justify-center px-[max(1rem,6vw)] py-16 md:py-24">
				<p className="text-[11px] font-bold uppercase tracking-[2px] text-primary">Coming soon</p>
				<h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
					This page is coming <em className="font-display font-normal italic">in the next pass.</em>
				</h1>
				<p className="mt-6 max-w-xl text-lg">
					We&rsquo;re rebuilding the site in stages. Until this page is ready, start from the homepage or tell us what you need.
				</p>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<Link
						href={localizedPath('/contact', locale)}
						className={`inline-flex min-h-11 items-center gap-2 rounded-[5px] bg-accent px-5 font-bold text-accent-content hover:underline ${FOCUS}`}
					>
						Talk to our team
						<span aria-hidden="true">&rarr;</span>
					</Link>
					<Link
						href={localizedPath('/', locale)}
						className={`inline-flex min-h-11 items-center rounded-sm font-bold text-primary underline underline-offset-4 hover:no-underline ${FOCUS}`}
					>
						Back to the homepage
					</Link>
				</div>
			</section>
		</div>
	)
}
