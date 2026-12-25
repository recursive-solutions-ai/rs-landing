'use client'

import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { paginationItems } from '@/lib/pagination'
import { Icon } from './Icon'
import { PostCard } from './PostCard'
import { S } from './styles'

const POSTS_PER_PAGE = 9

export interface BlogIndexPost {
	slug: string
	title: string
	heroImageUrl: string | null
	seoDesc: string | null
}

const PAGE: CSSProperties = { ...S.pill, background: '#FFFFFF', boxShadow: '0 2px 10px rgba(8,22,36,.08)' }
const PAGE_PICKED: CSSProperties = { ...S.pill, background: '#081624', color: '#FFFFFF' }

/** Previous and Next around the page numbers; phones get "Page 2 of 5" instead of the numbers. */
function Pages({ current, total, onChange }: { current: number; total: number; onChange: (page: number) => void }) {
	const button = (label: string, page: number, name: string) => (
		<button
			key={name}
			type="button"
			onClick={() => onChange(page)}
			disabled={page < 1 || page > total}
			aria-label={name}
			aria-current={page === current ? 'page' : undefined}
			className="rs-lift"
			style={{ ...(page === current ? PAGE_PICKED : PAGE), ...(page < 1 || page > total ? { opacity: 0.45, cursor: 'default' } : {}) }}
		>
			{label}
		</button>
	)
	return (
		<nav
			aria-label="Blog pages"
			style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '10px', paddingTop: '52px' }}
		>
			{button('Previous', current - 1, 'Previous page')}
			<span className="sm:hidden" style={{ fontSize: '17px' }}>
				Page {current} of {total}
			</span>
			<span className="hidden sm:flex" style={{ gap: '10px', alignItems: 'center' }}>
				{paginationItems(current, total, 1).map((item, i) =>
					item === 'ellipsis' ? (
						<span key={`gap-${i}`} aria-hidden="true">
							…
						</span>
					) : (
						button(String(item), item, `Page ${item}`)
					),
				)}
			</span>
			{button('Next', current + 1, 'Next page')}
		</nav>
	)
}

/**
 * The blog's search box, topics and cards. `posts` holds every post, newest first. With
 * `newestAbove` the page already shows the first one at the top, so the cards start with the second
 * until someone searches.
 */
export function BlogIndex({
	posts,
	newestAbove = false,
	perPage = POSTS_PER_PAGE,
	topics,
	href,
	words,
}: {
	posts: readonly BlogIndexPost[]
	newestAbove?: boolean
	/** A topic page shows all of its posts at once. */
	perPage?: number
	/** The topic links, rendered on the server. */
	topics: ReactNode
	/** What goes before a post's slug in its address. */
	href: string
	words: { search: string; none: string; clear: string }
}) {
	const [search, setSearch] = useState('')
	const [page, setPage] = useState(1)

	const query = search.trim().toLowerCase()
	const found = useMemo(() => {
		if (!query) return newestAbove ? posts.slice(1) : posts
		return posts.filter((post) => post.title.toLowerCase().includes(query) || post.seoDesc?.toLowerCase().includes(query))
	}, [posts, newestAbove, query])

	const pages = Math.ceil(found.length / perPage)
	const shown = found.slice((page - 1) * perPage, page * perPage)

	return (
		<>
			<section style={S.sectionTint}>
				<div style={S.wrap}>
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
							gap: '64px',
							alignItems: 'start',
						}}
					>
						<search style={S.stack22}>
							<label htmlFor="blog-search" style={{ fontSize: '26px', fontWeight: 600, letterSpacing: '-0.02em' }}>
								{words.search}
							</label>
							<div
								style={{
									background: '#FFFFFF',
									borderRadius: '40px',
									padding: '6px 22px',
									display: 'flex',
									alignItems: 'center',
									gap: '12px',
									border: '2px solid #081624',
								}}
							>
								<Icon size={24} width={2.4} color="#081624">
									<path d="m21 21-4.34-4.34" />
									<circle cx="11" cy="11" r="8" />
								</Icon>
								<input
									id="blog-search"
									type="search"
									value={search}
									onChange={(e) => {
										setSearch(e.target.value)
										setPage(1)
									}}
									style={{
										font: 'inherit',
										fontSize: '18px',
										padding: '13px 0',
										border: '0',
										background: 'transparent',
										width: '100%',
										boxSizing: 'border-box',
									}}
								/>
							</div>
						</search>
						{topics}
					</div>
				</div>
			</section>

			<section id="posts" aria-label="Blog posts" style={S.sectionWhite}>
				<div style={S.wrap}>
					{shown.length > 0 ? (
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '28px' }}>
							{shown.map((post) => (
								<PostCard key={post.slug} href={`${href}/${post.slug}`} title={post.title} image={post.heroImageUrl} />
							))}
						</div>
					) : (
						<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
							<p style={{ margin: '0', fontSize: '21px', fontWeight: 600 }}>{words.none}</p>
							{query ? (
								<button type="button" onClick={() => setSearch('')} className="rs-lift" style={PAGE_PICKED}>
									{words.clear}
								</button>
							) : null}
						</div>
					)}
					{pages > 1 ? (
						<Pages
							current={page}
							total={pages}
							onChange={(to) => {
								setPage(to)
								document.getElementById('posts')?.scrollIntoView({ block: 'start' })
							}}
						/>
					) : null}
					{/* Always in the page, so the count is announced when a search changes it. */}
					<p role="status" className="rs-sr-only">
						{query ? `${found.length} ${found.length === 1 ? 'post' : 'posts'} found` : ''}
					</p>
				</div>
			</section>
		</>
	)
}
