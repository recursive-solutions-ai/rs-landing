import { socialImageMetadata } from '@/lib/social-image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getBlogTopic, getBlogTopics } from '@growth-engine/sdk-server'
import { BlogList } from '@/components/blog/BlogList'
import { TopicLinks } from '@/components/blog/TopicLinks'
import { PageIntro } from '@/components/site/PageIntro'
import { PageFrame, SECTION, TEXT_LINK } from '@/components/site/blocks'
import { getDictionary, t } from '@/i18n'
import { getDbOrNull } from '@/lib/db'
import { robotsFor } from '@/lib/page-metadata'
import { buildUrl } from '@/lib/sitemap-shared'
import { breadcrumbLd } from '@/lib/seo-config'
import { JsonLd } from '@/components/seo/JsonLd'
import { localePrefix, localizedPath } from '@/lib/i18n-utils'
import { topicMetaDescription, topicMetaTitle } from '@/lib/topic-meta'

export const revalidate = 120
export const dynamicParams = true

// Topic hub pages: `/blog/topic/<keyword>` lists every published post sharing
// that keyword, so each cluster has one page linking to all of its posts and
// linked back from each of them (<TopicChips> on the post). Hubs are computed
// from stored post keywords by the SDK — nothing to curate — and appear once
// two posts share a keyword. Listed in the sitemap via buildTopicEntries().

async function loadTopic(slug: string, locale: string) {
	const db = getDbOrNull()
	if (!db) return null
	return getBlogTopic(db, slug, locale).catch(() => null)
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
	const { locale, slug } = await params
	const page = await loadTopic(slug, locale)
	if (!page) return { title: 'Topic not found' }
	const dict = await getDictionary(locale)
	const title = topicMetaTitle(dict, page.topic.label)
	const description = topicMetaDescription(dict, page.topic.label, page.topic.postCount)
	const path = `/blog/topic/${page.topic.slug}`
	const url = buildUrl(path, locale)
	const social = socialImageMetadata(title)
	return {
		...social,
		title,
		description,
		alternates: { canonical: url },
		openGraph: { title, description, url, type: 'website', ...social.openGraph },
		robots: robotsFor(path),
	}
}

export default async function BlogTopicPage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}) {
	const { locale, slug } = await params
	const page = await loadTopic(slug, locale)
	if (!page) notFound()

	const dict = await getDictionary(locale)
	const db = getDbOrNull()
	const topics = db ? await getBlogTopics(db, locale).catch(() => []) : []
	const title = t(dict, 'blog.topic.title', { topic: page.topic.label })

	const breadcrumb = breadcrumbLd([
		{ name: t(dict, 'nav.home'), url: buildUrl('', locale) },
		{ name: t(dict, 'nav.blog'), url: buildUrl('/blog', locale) },
		{ name: page.topic.label, url: buildUrl(`/blog/topic/${page.topic.slug}`, locale) },
	])

	return (
		<PageFrame>
			<JsonLd data={breadcrumb} />
			<PageIntro
				heading={title}
				body={t(dict, 'blog.topic.subtitle', {
					topic: page.topic.label,
					count: String(page.topic.postCount),
				})}
				action={
					<Link href={localizedPath('/blog', locale)} className={TEXT_LINK.dark}>
						{t(dict, 'blog.back')}
					</Link>
				}
			/>
			<div className={SECTION}>
				<BlogList
					posts={page.posts}
					locale={locale}
					localePrefix={localePrefix(locale)}
					postsPerPage={Math.max(page.posts.length, 1)}
					translations={{
						noPostsMessage: t(dict, 'blog.no.posts'),
						clearSearchLabel: t(dict, 'blog.clear.search'),
						searchLabel: t(dict, 'blog.search.label'),
					}}
				/>

				<TopicLinks
					topics={topics}
					locale={locale}
					label={t(dict, 'blog.topics.label')}
					currentSlug={page.topic.slug}
					className="mt-16"
				/>
			</div>
		</PageFrame>
	)
}
