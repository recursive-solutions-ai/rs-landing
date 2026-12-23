import type { Metadata } from 'next'
import Link from 'next/link'
import { PLACEHOLDER_PATH } from '@/components/chrome/chrome-links'
import { CtaButton, EM, SHELL, TEXT_LINK } from '@/components/site/blocks'
import { localizedPath } from '@/lib/i18n-utils'
import { canonicalMetadata } from '@/lib/page-metadata'

// The one target for every 2027 link whose page is not built in this pass.
// Never indexed: the page is deleted before launch, so the indexing switch skips it.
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

export default async function ComingSoonPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		// Fills the viewport below the header so no legacy page background shows above the footer.
		<div data-theme="rs-2027" className="flex min-h-[calc(100svh-4rem)] bg-base-100 text-base-content">
			<section className={`${SHELL} flex flex-col justify-center py-16 md:py-24`}>
				<h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
					This page is coming <em className={EM}>in the next pass.</em>
				</h1>
				<p className="mt-6 max-w-xl text-lg">
					We&rsquo;re rebuilding the site in stages. Until this page is ready, start from the homepage or tell us what you need.
				</p>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<CtaButton locale={locale} surface="light" />
					<Link
						href={localizedPath('/', locale)}
						className={TEXT_LINK.light}
					>
						Back to the homepage
					</Link>
				</div>
			</section>
		</div>
	)
}
