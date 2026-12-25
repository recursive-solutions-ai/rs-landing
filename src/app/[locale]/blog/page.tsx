import type { Metadata } from 'next'
import { getBlogPosts, getBlogTopics } from '@growth-engine/sdk-server'
import Link from 'next/link'
import { BlogIndex } from '@/components/rs/BlogIndex'
import { S } from '@/components/rs/styles'
import { TopicPills } from '@/components/rs/TopicPills'
import { ClosingSection } from '@/components/site/ClosingSection'
import { ContentImage } from '@/components/ui/ContentImage'
import { getDictionary, t } from '@/i18n'
import { getDbOrNull } from '@/lib/db'
import { formatDate, localizedPath } from '@/lib/i18n-utils'
import { robotsFor } from '@/lib/page-metadata'
import { buildUrl } from '@/lib/sitemap-shared'
import { socialImageMetadata } from '@/lib/social-image'

type Props = { params: Promise<{ locale: string }> }

export const revalidate = 60

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params
	const title = 'Blog: Practical Guides for Small Businesses'
	const description = 'Practical guides on getting found, winning clients and keeping work moving, from the team at Recursive Solutions.'
	const social = socialImageMetadata(title)
	return {
		...social,
		title,
		description,
		alternates: { canonical: buildUrl('/blog', locale) },
		openGraph: { title, description, url: buildUrl('/blog', locale), type: 'website', ...social.openGraph },
		robots: robotsFor('/blog'),
	}
}

export default async function BlogPage({ params }: Props) {
	const { locale } = await params
	const dict = await getDictionary(locale)
	const db = getDbOrNull()
	const [posts, topics] = db
		? await Promise.all([getBlogPosts(db, { locale, limit: 0 }), getBlogTopics(db, locale).catch(() => [])])
		: [[], []]
	const newest = posts[0]

	return (
		<div className="rs-site">
			{/* Top: the newest post */}
			<section style={S.sectionNavy}>
				<div className="rs-top rs-top-scene" style={{ minHeight: '640px' }}>
					<div className="rs-top-inner">
						<div className="rs-top-grid">
							<div style={S.topText}>
								<h1 style={S.h1}>
									Practical guides for <em style={S.serifTeal}>small businesses.</em>
								</h1>
								<p style={S.lead}>On getting found, winning clients and keeping work moving.</p>
							</div>
							{newest ? (
								<div style={S.topSide}>
									<Link
										href={localizedPath(`/blog/${newest.slug}`, locale)}
										className="rs-lift"
										style={{
											display: 'block',
											background: '#65DADD',
											borderRadius: '8px',
											overflow: 'hidden',
											textDecoration: 'none',
											color: '#081624',
											boxShadow: '0 30px 70px rgba(0,0,0,.4)',
										}}
									>
										{newest.heroImageUrl ? (
											<ContentImage
												src={newest.heroImageUrl}
												alt=""
												width={1200}
												height={675}
												sizes="(min-width: 980px) 560px, 94vw"
												loading="eager"
												fetchPriority="high"
												style={S.photo16x9}
											/>
										) : null}
										<span style={{ display: 'block', padding: '26px 30px 30px' }}>
											<span style={{ fontSize: '16px', fontWeight: 700 }}>Newest&nbsp;· {formatDate(newest.createdAt, locale)}</span>
											<span
												style={{
													display: 'block',
													paddingTop: '6px',
													fontSize: '28px',
													lineHeight: 1.2,
													letterSpacing: '-0.03em',
													fontWeight: 600,
												}}
											>
												{newest.title}
											</span>
										</span>
									</Link>
								</div>
							) : null}
						</div>
					</div>
				</div>
			</section>

			<BlogIndex
				posts={posts.map(({ slug, title, heroImageUrl, seoDesc }) => ({ slug, title, heroImageUrl, seoDesc }))}
				newestAbove
				topics={<TopicPills topics={topics} label={t(dict, 'blog.topics.label')} locale={locale} />}
				href={localizedPath('/blog', locale)}
				words={{ search: t(dict, 'blog.search.label'), none: t(dict, 'blog.no.posts'), clear: t(dict, 'blog.clear.search') }}
			/>
			<ClosingSection line="Reading about it is free. So is telling us what’s stuck." locale={locale} />
		</div>
	)
}
