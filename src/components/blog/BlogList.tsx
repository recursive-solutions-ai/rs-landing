'use client'

import { useMemo, useState } from 'react'
import { BUTTON, CARD_GRID, CONTROL } from '@/components/site/blocks'
import { BlogCard, type BlogCardPost } from './BlogCard'
import { paginationItems } from '@/lib/pagination'

const BLOG_POSTS_PER_PAGE = 9

/** Cards in the first desktop row are above the fold on the blog index. */
const EAGER_CARDS = 3

interface BlogListProps {
	posts: BlogCardPost[]
	locale: string
	/** URL prefix for the locale: '' for the default language, '/fr' otherwise. */
	localePrefix: string
	translations: {
		noPostsMessage: string
		clearSearchLabel: string
		/** Visible label of the search field. */
		searchLabel: string
	}
	/** Posts per page (default 9). */
	postsPerPage?: number
}

const PAGE_BUTTON =
	'inline-flex min-h-11 min-w-11 items-center justify-center rounded-[5px] border border-base-content/60 px-3 font-bold not-aria-[current]:hover:border-primary not-aria-[current]:hover:text-primary aria-[current]:border-primary aria-[current]:bg-primary aria-[current]:text-primary-content disabled:pointer-events-none disabled:opacity-50 focus-ring-light'

/** Previous and Next around the page numbers; phones get "Page 2 of 5" instead of the numbers. */
function Pagination({ current, total, onChange }: { current: number; total: number; onChange: (page: number) => void }) {
	return (
		<nav aria-label="Blog pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
			<button
				className={PAGE_BUTTON}
				disabled={current <= 1}
				onClick={() => onChange(current - 1)}
				aria-label="Previous page"
			>
				Previous
			</button>
			<span className="px-2 sm:hidden">
				Page {current} of {total}
			</span>
			<div className="hidden gap-2 sm:flex">
				{paginationItems(current, total, 1).map((item, i) =>
					item === 'ellipsis' ? (
						<span key={`ellipsis-${i}`} aria-hidden="true" className="inline-flex min-w-6 items-center justify-center">
							…
						</span>
					) : (
						<button
							key={item}
							className={PAGE_BUTTON}
							onClick={() => onChange(item)}
							aria-label={`Page ${item}`}
							aria-current={item === current ? 'page' : undefined}
						>
							{item}
						</button>
					),
				)}
			</div>
			<button
				className={PAGE_BUTTON}
				disabled={current >= total}
				onClick={() => onChange(current + 1)}
				aria-label="Next page"
			>
				Next
			</button>
		</nav>
	)
}

/**
 * Local replacement for the SDK BlogList (client-side search + pagination),
 * minus the authors / URL-driven pagination props this site never passes, in the
 * 2027 design. Cards use the local next/image-backed BlogCard.
 */
export function BlogList({ posts, locale, localePrefix, translations, postsPerPage }: BlogListProps) {
	const perPage = postsPerPage ?? BLOG_POSTS_PER_PAGE
	const [search, setSearch] = useState('')
	const [clientPage, setClientPage] = useState(1)

	const filtered = useMemo(() => {
		if (!search.trim()) return posts
		const q = search.toLowerCase()
		return posts.filter(
			(p) => p.title.toLowerCase().includes(q) || (p.seoDesc && p.seoDesc.toLowerCase().includes(q)),
		)
	}, [posts, search])

	const totalPages = Math.ceil(filtered.length / perPage)
	const paginated = filtered.slice((clientPage - 1) * perPage, clientPage * perPage)

	return (
		<section aria-label="Blog posts">
			<search className="mb-10 block max-w-md">
				<label className="font-bold">
					{translations.searchLabel}
					<input
						type="search"
						value={search}
						onChange={(e) => {
							setSearch(e.target.value)
							setClientPage(1)
						}}
						className={CONTROL}
					/>
				</label>
			</search>

			{paginated.length === 0 ? (
				<div className="py-8">
					<p className="text-lg">{translations.noPostsMessage}</p>
					{search && (
						<button onClick={() => setSearch('')} className={`${BUTTON.light} mt-4`}>
							{translations.clearSearchLabel}
						</button>
					)}
				</div>
			) : (
				<div className={`${CARD_GRID} min-[850px]:gap-y-12`}>
					{paginated.map((post, i) => (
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
							eager={clientPage === 1 && i < EAGER_CARDS}
						/>
					))}
				</div>
			)}

			{totalPages > 1 && <Pagination current={clientPage} total={totalPages} onChange={setClientPage} />}
		</section>
	)
}
