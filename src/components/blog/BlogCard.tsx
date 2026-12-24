import Link from 'next/link'
import { CARD } from '@/components/site/blocks'
import { ContentImage } from '@/components/ui/ContentImage'
import { formatDate } from '@/lib/i18n-utils'

export interface BlogCardPost {
	slug: string
	title: string
	content: string
	heroImageUrl: string | null
	seoDesc: string | null
	createdAt: Date | string
}

interface BlogCardProps extends BlogCardPost {
	locale: string
	/** URL prefix for the locale: '' for the default language, '/fr' otherwise. */
	localePrefix: string
	/** `h3` where a section heading sits above the cards. */
	as?: 'h2' | 'h3'
	/** Above-the-fold card: load eagerly with high fetch priority (LCP). */
	eager?: boolean
}

/** Every card sits in `CARD_GRID` inside `SHELL`: one column, then three from 850px that top out near 385px. */
const IMAGE_SIZES = '(min-width: 1360px) 385px, (min-width: 850px) 29vw, 88vw'

/**
 * Local replacement for the Growth Engine SDK BlogCard (which renders a raw
 * <img> and has no image slot), in the 2027 design with the SDK's microdata.
 * The whole card is one link. Server/client agnostic.
 */
export function BlogCard({
	slug,
	title,
	content,
	heroImageUrl,
	seoDesc,
	createdAt,
	locale,
	localePrefix,
	as: Heading = 'h2',
	eager = false,
}: BlogCardProps) {
	// formatDate matches the SDK's (toLocaleDateString, long month).
	const date = formatDate(createdAt, locale)
	const isoDate = new Date(createdAt).toISOString()
	const preview = seoDesc ?? content.replace(/<[^>]*>/g, '').slice(0, 160) + '...'

	return (
		<article itemScope itemType="https://schema.org/BlogPosting" className={CARD}>
			<Link href={`${localePrefix}/blog/${slug}`} className="group block rounded-[3px] focus-ring-light">
				{heroImageUrl && (
					<figure className="relative mb-5 aspect-video overflow-hidden rounded-[3px] bg-base-200">
						<ContentImage
							src={heroImageUrl}
							alt=""
							fill
							sizes={IMAGE_SIZES}
							loading={eager ? 'eager' : 'lazy'}
							fetchPriority={eager ? 'high' : undefined}
							className="object-cover"
						/>
					</figure>
				)}
				<time className="text-sm text-base-content/75" dateTime={isoDate}>
					{date}
				</time>
				<Heading className="mt-2 text-[1.375rem] font-semibold leading-snug tracking-[-0.02em] group-hover:text-primary">
					{title}
				</Heading>
				<p className="mt-3 line-clamp-3 text-base-content/80">{preview}</p>
			</Link>
		</article>
	)
}
