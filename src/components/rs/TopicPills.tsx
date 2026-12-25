import Link from 'next/link'
import type { CSSProperties } from 'react'
import { localizedPath } from '@/lib/i18n-utils'
import { S } from './styles'

const PILL: CSSProperties = { ...S.pill, display: 'inline-block', textDecoration: 'none' }
const PICKED: CSSProperties = { ...PILL, background: '#081624', color: '#FFFFFF' }

/** Topics come from the posts' keywords, which can be all lower case. */
export const asLabel = (topic: string) => topic.charAt(0).toUpperCase() + topic.slice(1)

/** Links to the topic pages, as rounded buttons. "All posts" is the blog itself. */
export function TopicPills({
	topics,
	current,
	label,
	locale,
}: {
	topics: ReadonlyArray<{ slug: string; label: string }>
	/** Slug of the topic page this is on; none on the blog itself. */
	current?: string
	label: string
	locale: string
}) {
	return (
		<nav aria-label={label}>
			<p style={{ margin: '0 0 16px', fontSize: '26px', fontWeight: 600, letterSpacing: '-0.02em' }}>{label}</p>
			<div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
				<Link
					href={localizedPath('/blog', locale)}
					aria-current={current ? undefined : 'page'}
					className="rs-lift"
					style={current ? PILL : PICKED}
				>
					All posts
				</Link>
				{topics.map((topic) => (
					<Link
						key={topic.slug}
						href={localizedPath(`/blog/topic/${encodeURIComponent(topic.slug)}`, locale)}
						aria-current={topic.slug === current ? 'page' : undefined}
						className="rs-lift"
						style={topic.slug === current ? PICKED : PILL}
					>
						{asLabel(topic.label)}
					</Link>
				))}
			</div>
		</nav>
	)
}
