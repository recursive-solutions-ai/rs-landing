import { CARD_GRID, H3, SECTION } from '@/components/site/blocks'
import { BlogCard, type BlogCardPost } from './BlogCard'

interface RelatedArticlesProps {
	/** Already ranked (getRelatedPosts). */
	posts: BlogCardPost[]
	locale: string
	/** URL prefix for the locale: '' for the default language, '/fr' otherwise. */
	localePrefix: string
	heading: string
}

/**
 * Local replacement for the SDK RelatedArticles, minus the booking-CTA slot
 * this site never uses. Cards use the next/image-backed BlogCard; they sit
 * below the article, so their images stay lazy.
 */
export function RelatedArticles({ posts, locale, localePrefix, heading }: RelatedArticlesProps) {
	if (posts.length === 0) return null

	return (
		<aside aria-label={heading} className="bg-base-200">
			<div className={SECTION}>
				<h2 className={`${H3} mb-9`}>{heading}</h2>
				<div className={CARD_GRID}>
					{posts.map((post) => (
						<BlogCard
							key={post.slug}
							slug={post.slug}
							title={post.title}
							content={post.content}
							heroImageUrl={post.heroImageUrl}
							seoDesc={post.seoDesc}
							createdAt={post.createdAt}
							locale={locale}
							localePrefix={localePrefix}
							as="h3"
						/>
					))}
				</div>
			</div>
		</aside>
	)
}
