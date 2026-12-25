import Link from 'next/link'
import { S } from '@/components/rs/styles'
import { localizedPath } from '@/lib/i18n-utils'
import { CTA } from './blocks'

/** The section that ends a page: full width, centered, one button. */
export function ClosingSection({
	id,
	line = 'Tell us where you’re getting stuck. We’ll talk through what to tackle first.',
	locale,
}: {
	id?: string
	/** The sentence under the heading. */
	line?: string
	locale: string
}) {
	return (
		<section id={id} aria-labelledby="closing-h" className="rs-site" style={S.sectionTeal}>
			<div aria-hidden="true" className="rs-lights" style={S.decoration}>
				<div className="rs-corner rs-corner-left">
					<img src="/2027/ribbons/corner-left.webp" alt="" className="rs-corner-image" loading="lazy" decoding="async" />
					<img
						src="/2027/ribbons/corner-left-light.webp"
						alt=""
						className="rs-light rs-light-diagonal rs-light-second"
						style={S.fill}
						loading="lazy"
						decoding="async"
					/>
				</div>
				<div className="rs-corner rs-corner-right">
					<img src="/2027/ribbons/corner-right.webp" alt="" className="rs-corner-image" loading="lazy" decoding="async" />
					<img
						src="/2027/ribbons/corner-right-light.webp"
						alt=""
						className="rs-light rs-light-diagonal"
						style={S.fill}
						loading="lazy"
						decoding="async"
					/>
				</div>
			</div>
			<div style={S.closingWrap}>
				<h2 id="closing-h" style={S.closingHeading}>
					What would you take <em style={S.serifNavy}>off your plate?</em>
				</h2>
				<p style={S.closingLine}>{line}</p>
				<Link href={localizedPath(CTA.href, locale)} className="rs-lift" style={S.buttonNavy}>
					{CTA.label}
				</Link>
			</div>
		</section>
	)
}
