import Link from 'next/link'
import { ContentImage } from '@/components/ui/ContentImage'
import { S } from './styles'

/** Three to a row at most: a card tops out near 360px. */
const IMAGE_SIZES = '(min-width: 700px) 480px, 94vw'

/** A blog post as a card: its picture and its title. The whole card is one link. */
export function PostCard({
	href,
	title,
	image,
	eager = false,
}: {
	href: string
	title: string
	image: string | null
	/** For cards on the first screen. */
	eager?: boolean
}) {
	return (
		<Link href={href} className="rs-lift" style={S.postCard}>
			{image ? (
				<ContentImage
					src={image}
					alt=""
					width={960}
					height={540}
					sizes={IMAGE_SIZES}
					loading={eager ? 'eager' : 'lazy'}
					style={S.photo16x9}
				/>
			) : null}
			<span style={S.postTitle}>{title}</span>
		</Link>
	)
}
