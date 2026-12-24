import type { Metadata } from 'next'
import { ServicePage } from '@/components/services/ServicePage'
import meeting from '@/components/home/images/office-meeting.jpg'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/services/grow', locale, {
		title: 'Blog, Social Content and Search for Small Businesses',
		description: 'We handle the blog, social content, keyword research and analytics so people can find you.',
	})
}

export default async function GrowPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<ServicePage
			locale={locale}
			intro={{
				heading: 'Get found by more of the right people.',
				body: 'We handle the content and the numbers. You approve what goes out.',
				image: { src: meeting, alt: 'A business owner listening across a desk during a client meeting' },
			}}
			included={[
				{ title: 'Blog', body: 'We plan topics around what your customers search for and write the posts.' },
				{ title: 'Social content', body: 'We draft posts in your voice.' },
				{ title: 'Search', body: 'We research the searches that matter and track where you show up on Google and in AI answers.' },
				{ title: 'Analytics', body: 'We connect your numbers and show you what\u2019s working each month.' },
			]}
			result={{
				study: CASE_STUDIES.liveCase,
				link: 'See the blog project',
				image: {
					src: '/use-cases/livecase/blog-index.webp',
					alt: 'LiveCase blog page with rows of recent illustrated posts',
					width: 1600,
					height: 1000,
				},
			}}
		/>
	)
}
