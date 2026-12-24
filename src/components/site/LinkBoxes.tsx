import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { localizedPath } from "@/lib/i18n-utils"
import { CARD, CARD_GRID, H3, TEXT_LINK } from "./blocks"

export interface LinkBox {
	title: string
	body: string
	link: string
	href: string
	image?: { src: StaticImageData; alt: string }
}

/** Three equal boxes from 850px: a photo if given, a heading, a short body and one link each. */
export function LinkBoxes({
	boxes,
	locale,
	as: Heading = "h3",
}: {
	boxes: ReadonlyArray<LinkBox>
	locale: string
	/** `h2` where no section heading sits above the boxes. */
	as?: "h2" | "h3"
}) {
	return (
		<div className={CARD_GRID}>
			{boxes.map((box) => (
				<article key={box.title} className={CARD}>
					{box.image ? (
						<div className="relative mb-5 h-60 overflow-hidden bg-neutral min-[850px]:h-[clamp(170px,16vw,275px)]">
							<Image
								src={box.image.src}
								alt={box.image.alt}
								fill
								sizes="(min-width: 850px) 30vw, 100vw"
								className="object-cover"
							/>
						</div>
					) : null}
					<Heading className={H3}>{box.title}</Heading>
					<p className="my-4">{box.body}</p>
					<Link href={localizedPath(box.href, locale)} className={`${TEXT_LINK.light} mt-auto self-start`}>
						{box.link}
					</Link>
				</article>
			))}
		</div>
	)
}
