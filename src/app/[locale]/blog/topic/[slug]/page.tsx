import { socialImageMetadata } from '@/lib/social-image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getBlogTopic, getBlogTopics } from '@growth-engine/sdk-server'
import { BlogIndex } from '@/components/rs/BlogIndex'
import { S } from '@/components/rs/styles'
import { TopicPills, asLabel } from '@/components/rs/TopicPills'
import { ClosingSection } from '@/components/site/ClosingSection'
import { getDictionary, t } from '@/i18n'
import { getDbOrNull } from '@/lib/db'
import { robotsFor } from '@/lib/page-metadata'
import { buildUrl } from '@/lib/sitemap-shared'
import { breadcrumbLd } from '@/lib/seo-config'
import { JsonLd } from '@/components/seo/JsonLd'
import { localizedPath } from '@/lib/i18n-utils'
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

	const breadcrumb = breadcrumbLd([
		{ name: t(dict, 'nav.home'), url: buildUrl('', locale) },
		{ name: t(dict, 'nav.blog'), url: buildUrl('/blog', locale) },
		{ name: page.topic.label, url: buildUrl(`/blog/topic/${page.topic.slug}`, locale) },
	])

	return (
		<div className="rs-site">
			<JsonLd data={breadcrumb} />
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '380px' }}>
					<div className="rs-top-inner">
						<div style={S.topText}>
							<h1 style={S.h1}>{asLabel(page.topic.label)}</h1>
							<p style={S.lead}>
								{t(dict, 'blog.topic.subtitle', { topic: page.topic.label, count: String(page.topic.postCount) })}
							</p>
						</div>
					</div>
				</div>
			</section>
			<BlogIndex
				posts={page.posts.map(({ slug, title, heroImageUrl, seoDesc }) => ({ slug, title, heroImageUrl, seoDesc }))}
				perPage={Math.max(page.posts.length, 1)}
				topics={<TopicPills topics={topics} current={page.topic.slug} label={t(dict, 'blog.topics.label')} locale={locale} />}
				href={localizedPath('/blog', locale)}
				words={{ search: t(dict, 'blog.search.label'), none: t(dict, 'blog.no.posts'), clear: t(dict, 'blog.clear.search') }}
			/>
			<ClosingSection line="Reading about it is free. So is telling us what’s stuck." locale={locale} />
		</div>
	)
}
