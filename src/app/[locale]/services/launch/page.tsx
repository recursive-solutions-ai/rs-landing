import type { Metadata } from 'next'
import { ServicePage } from '@/components/services/ServicePage'
import florist from '@/components/home/images/florist-shop.jpg'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/services/launch', locale, {
		title: 'Launch Your Business: Website, Software and First Client',
		description: 'Define your services, build your website and choose the right software before you open.',
	})
}

export default async function LaunchPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<ServicePage
			locale={locale}
			intro={{
				heading: 'Start with everything in place.',
				body: 'Get the website, the software and the first-client steps ready before you open.',
				image: { src: florist, alt: 'A florist wrapping a bouquet at the counter of her flower shop' },
			}}
			included={[
				{ title: 'Your services', body: 'We help you define what you sell, who it\u2019s for and how to explain it.' },
				{ title: 'Your website', body: 'We design and build a site that reflects your business and gives people one clear way to reach you.' },
				{ title: 'Your software', body: 'We advise you on the tools you need, set them up and connect them.' },
				{ title: 'Your first client', body: 'We set up booking, the agreement, onboarding and the first invoice, then test it before you open.' },
			]}
			result={{
				study: CASE_STUDIES.myLittleParis,
				after: 'after the rebuild',
				link: 'See the café project',
				image: {
					src: '/use-cases/my-little-paris/website-after.webp',
					alt: 'My Little Paris homepage after the rebuild, with the headline Kids play freely. Parents dine peacefully.',
					width: 1400,
					height: 950,
				},
			}}
		/>
	)
}
