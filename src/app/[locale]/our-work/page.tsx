import type { Metadata } from 'next'
import { LinkBoxes, type LinkBox } from '@/components/site/LinkBoxes'
import { PageIntro } from '@/components/site/PageIntro'
import { PageFrame, SECTION } from '@/components/site/blocks'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

// 2027 Our work page, worded as section 8 of the December 23 brief.
export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/our-work', locale, {
		title: 'Client Projects: Websites, Search and Billing',
		description:
			'See what we\u2019ve built with our clients: fewer unpaid invoices, more blog clicks from Google and websites that are easier to find.',
	})
}

const { roadmapTax, liveCase, myLittleParis, mantleTax } = CASE_STUDIES

const PROJECTS: ReadonlyArray<LinkBox> = [
	{
		title: roadmapTax.client,
		body: `${roadmapTax.figure} less in unpaid invoices, and client information in one place.`,
		link: 'See the Roadmap project',
		href: roadmapTax.href,
		image: {
			src: '/use-cases/roadmap-tax/website-after.webp',
			alt: 'Roadmap Tax homepage with the headline Keep more of what you earn. Every year.',
		},
	},
	{
		title: liveCase.client,
		body: `${liveCase.figure} daily blog clicks from Google.`,
		link: 'See the blog project',
		href: liveCase.href,
		image: {
			src: '/use-cases/livecase/website-home.webp',
			alt: 'LiveCase homepage with the headline Where theory meets practice',
		},
	},
	{
		title: myLittleParis.client,
		body: `${myLittleParis.figure} Google search appearances after a rebuild.`,
		link: 'See the caf\u00e9 project',
		href: myLittleParis.href,
		image: {
			src: '/use-cases/my-little-paris/website-after.webp',
			alt: 'My Little Paris homepage with the headline Kids play freely. Parents dine peacefully.',
		},
	},
	{
		title: mantleTax.client,
		body: 'A rebuilt site with a page for every service.',
		link: 'See the Mantle project',
		href: mantleTax.href,
		image: {
			src: '/use-cases/mantle-tax/website-after.webp',
			alt: 'Mantle Tax Solutions homepage with the headline Your financial world, finally connected',
		},
	},
]

export default async function OurWorkPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<PageFrame>
			<PageIntro heading={'What we\u2019ve built with our clients.'} />
			<div className={SECTION}>
				<LinkBoxes as="h2" columns={2} boxes={PROJECTS} locale={locale} />
			</div>
		</PageFrame>
	)
}
