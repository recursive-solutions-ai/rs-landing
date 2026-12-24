import { socialImageMetadata } from '@/lib/social-image'
import type { Metadata } from 'next'
import { getBlogPosts, getBlogTopics } from '@growth-engine/sdk-server'
import { BlogList } from '@/components/blog/BlogList'
import { TopicLinks } from '@/components/blog/TopicLinks'
import { PageIntro } from '@/components/site/PageIntro'
import { PageFrame, SECTION } from '@/components/site/blocks'
import { getDictionary, t } from '@/i18n'
import { getDbOrNull } from '@/lib/db'
import { robotsFor } from '@/lib/page-metadata'
import { buildUrl } from '@/lib/sitemap-shared'
import { localePrefix } from '@/lib/i18n-utils'

export const revalidate = 60

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>
}): Promise<Metadata> {
	const { locale } = await params
	const title = 'Blog: Practical Guides for Small Businesses'
	const description =
		'Practical guides on getting found, using AI and automation, and keeping work moving, from the team at Recursive Solutions.'
	const social = socialImageMetadata(title)
	return {
		...social,
		title,
		description,
		alternates: {
			canonical: buildUrl('/blog', locale),
		},
		openGraph: {
			title,
			description,
			url: buildUrl('/blog', locale),
			type: 'website',
			...social.openGraph,
		},
		robots: robotsFor('/blog'),
	}
}

export default async function BlogPage({
	params,
}: {
	params: Promise<{ locale: string }>
}) {
	const { locale } = await params
	const dict = await getDictionary(locale)
	const db = getDbOrNull()
	const [posts, topics] = db
		? await Promise.all([
				getBlogPosts(db, { locale, limit: 0 }),
				getBlogTopics(db, locale).catch(() => []),
			])
		: [[], []]

	return (
		<PageFrame>
			<PageIntro heading={t(dict, 'blog.heading')} body={t(dict, 'blog.subtitle')} />
			<div className={SECTION}>
				<BlogList
					posts={posts}
					locale={locale}
					localePrefix={localePrefix(locale)}
					translations={{
						noPostsMessage: t(dict, 'blog.no.posts'),
						clearSearchLabel: t(dict, 'blog.clear.search'),
						searchLabel: t(dict, 'blog.search.label'),
					}}
				/>

				{/* Every hub, as crawlable links. Below the list: with ~80 hubs, the
				    chips above it would push the posts off the first screen. */}
				<TopicLinks topics={topics} locale={locale} label={t(dict, 'blog.topics.label')} className="mt-16" />
			</div>
		</PageFrame>
	)
}
