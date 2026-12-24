import type { Metadata } from 'next'
import { ClosingSection } from '@/components/site/ClosingSection'
import { PageIntro } from '@/components/site/PageIntro'
import { TeamProfiles } from '@/components/site/TeamGrid'
import { PageFrame, SECTION } from '@/components/site/blocks'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 About page, worded as section 9 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/about', locale, {
		title: 'Meet the Team: Recursive Solutions',
		description:
			'A small remote team that helps owners across the US launch, grow and set up how the work gets done.',
	})
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<PageFrame>
			<PageIntro
				heading="A small team that builds it with you."
				body={'Recursive Solutions helps small businesses launch, grow and set up how the work gets done. We\u2019re a remote team, and we work with owners across the US.'}
			/>
			<div className={SECTION}>
				<TeamProfiles />
			</div>
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
