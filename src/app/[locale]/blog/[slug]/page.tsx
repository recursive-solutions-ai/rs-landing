import { socialImageMetadata } from '@/lib/social-image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
	getBlogPost,
	getBlogPosts,
	getBlogAuthors,
	getBlogTopicsForPost,
	getBusinessConfig,
	getRelatedPosts,
} from '@growth-engine/sdk-server'
import { BlogContent } from '@growth-engine/sdk-client/components'
import { RelatedArticles } from '@/components/blog/RelatedArticles'
import { TopicLinks } from '@/components/blog/TopicLinks'
import { ClosingSection } from '@/components/site/ClosingSection'
import { PageFrame, SECTION, SHELL, TEXT_LINK } from '@/components/site/blocks'
import { ContentImage } from '@/components/ui/ContentImage'
import { CONTENT_IMAGE_SIZES, optimizeContentImages } from '@/lib/optimize-content-images'
import { getDictionary, t } from '@/i18n'
import { supportedLocales } from '@/i18n/config'
import { getDbOrNull } from '@/lib/db'
import { buildUrl } from '@/lib/sitemap-shared'
import { breadcrumbLd } from '@/lib/seo-config'
import { JsonLd } from '@/components/seo/JsonLd'
import { formatDate, localePrefix, localizedPath } from '@/lib/i18n-utils'
import { normalizeBlogKeywords } from '@/lib/blog-keywords'
import { normalizeContentLocaleLinks } from '@/lib/content-locale-links'

export const revalidate = 120

/** One reading column for the title, picture and text: about 75 characters a line. */
const COLUMN = 'mx-auto max-w-[42.5rem]'

// Render slugs that generateStaticParams didn't prebuild (posts added after the
// last build, or ALL posts when the build ran without Turso env) on demand
// instead of 404ing. Without this, App Router locks the route to fallback:false
// and any un-prebuilt slug falls through to the [...rest] catch-all.
export const dynamicParams = true

export async function generateStaticParams() {
	const db = getDbOrNull()
	if (!db) return []
	const results = await Promise.all(
		supportedLocales.map((locale) => getBlogPosts(db, { locale, limit: 0 })),
	)
	return results.flatMap((posts, i) =>
		posts.map((post) => ({ locale: supportedLocales[i], slug: post.slug })),
	)
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
	const { locale, slug } = await params
	const db = getDbOrNull()
	const post = db ? await getBlogPost(db, slug, locale) : null
	// getBlogPost has no status filter — never emit metadata for drafts
	if (!post || post.status !== 'published') return { title: 'Post not found' }
	const social = socialImageMetadata(post.seoTitle ?? post.title)
	return {
		...social,
		title: post.seoTitle ?? post.title,
		description: post.seoDesc ?? undefined,
		alternates: {
			canonical: buildUrl(`/blog/${slug}`, locale),
		},
		openGraph: {
			title: post.seoTitle ?? post.title,
			description: post.seoDesc ?? undefined,
			...social.openGraph,
			type: 'article',
		},
	}
}

export default async function BlogPostPage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>
}) {
	const { locale, slug } = await params
	const dict = await getDictionary(locale)
	const db = getDbOrNull()
	if (!db) notFound()

	const post = await getBlogPost(db, slug, locale)
	// getBlogPost has no status filter — drafts/archived must 404, not render
	if (!post || post.status !== 'published') notFound()

	// Related posts and topic hubs are ranked by the SDK from stored keywords —
	// the same deterministic ranking Brain's orphan check runs — so every post
	// links out to 3–5 siblings and up to its hub page(s) in server HTML.
	const [relatedPosts, topics, business, authors] = await Promise.all([
		getRelatedPosts(db, post, { locale }).catch(() => []),
		getBlogTopicsForPost(db, post).catch(() => []),
		getBusinessConfig(db).catch(() => null),
		// getBlogAuthor() looks up by AUTHOR slug — posts only carry authorId,
		// so resolve the byline from the full author list instead
		getBlogAuthors(db).catch(() => []),
	])
	// structural annotation: the SDK's BlogAuthor type doesn't resolve
	// (@growth-engine/types isn't shipped with the vendored SDKs)
	const author =
		authors.find((a: { id?: unknown }) => a.id === post.authorId) ?? null

	const date = formatDate(post.createdAt, locale)

	// Post bodies were authored when the default language lived under `/en/...`,
	// so their in-text cross-links still point there. Rewrite them to the bare
	// path so internal links and canonicals agree — see content-locale-links.ts.
	const content = normalizeContentLocaleLinks(post.content, locale)

	const breadcrumb = breadcrumbLd([
		{ name: t(dict, 'nav.home'), url: buildUrl('', locale) },
		{ name: t(dict, 'nav.blog'), url: buildUrl('/blog', locale) },
		{ name: post.title, url: buildUrl(`/blog/${slug}`, locale) },
	])

	return (
		<PageFrame>
			<JsonLd data={breadcrumb} />
			<article>
				<header className="bg-neutral text-neutral-content">
					<div className={`${SHELL} py-[clamp(3rem,5vw,5rem)]`}>
						<div className={COLUMN}>
							<h1 className="text-[clamp(2rem,3.6vw,2.875rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-balance">
								{post.title}
							</h1>
							<time className="mt-5 block text-neutral-content/90">{date}</time>
							<Link href={localizedPath('/blog', locale)} className={`${TEXT_LINK.dark} mt-5`}>
								{t(dict, 'blog.back')}
							</Link>
						</div>
					</div>
				</header>

				<div className={SECTION}>
					<div className={`${COLUMN} article-body`}>
						{post.heroImageUrl && (
							<figure className="relative mb-10 aspect-video overflow-hidden rounded-[3px] bg-base-200">
								{/* LCP image: fills the reading column */}
								<ContentImage
									src={post.heroImageUrl}
									alt=""
									fill
									sizes={CONTENT_IMAGE_SIZES}
									loading="eager"
									fetchPriority="high"
									className="object-cover"
								/>
							</figure>
						)}

						{/* html carries the next/image-optimized body; post.content stays
						    untouched so JSON-LD (FAQ, word count, images) is unchanged. */}
						<BlogContent
							html={optimizeContentImages(content)}
							post={{
								...post,
								content,
								keywords: normalizeBlogKeywords(post.keywords),
							}}
							author={author ?? undefined}
							business={business ?? undefined}
						/>
						<TopicLinks
							topics={topics}
							locale={locale}
							label={t(dict, 'blog.filed.under')}
							showCounts={false}
							className="mt-12"
						/>
					</div>
				</div>
			</article>

			{/* One row only: three cards fill the grid's three columns. */}
			<RelatedArticles
				posts={relatedPosts.slice(0, 3)}
				locale={locale}
				localePrefix={localePrefix(locale)}
				heading={t(dict, 'blog.related.posts')}
			/>
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
