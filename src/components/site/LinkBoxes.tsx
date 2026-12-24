import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { localizedPath } from "@/lib/i18n-utils"
import { CARD, CARD_GRID, CARD_GRID_2, H3, TEXT_LINK } from "./blocks"

export interface LinkBox {
	title: string
	body: string
	link: string
	href: string
	image?: { src: StaticImageData | string; alt: string }
}

/** Equal boxes from 850px, three to a row unless `columns` is 2: a photo if given, a heading, a short body and one link each. */
export function LinkBoxes({
	boxes,
	locale,
	as: Heading = "h3",
	columns = 3,
}: {
	boxes: ReadonlyArray<LinkBox>
	locale: string
	/** `h2` where no section heading sits above the boxes. */
	as?: "h2" | "h3"
	columns?: 2 | 3
}) {
	return (
		<div className={columns === 2 ? CARD_GRID_2 : CARD_GRID}>
			{boxes.map((box) => (
				<article key={box.title} className={CARD}>
					{box.image ? (
						<div
							className={`relative mb-5 overflow-hidden bg-neutral ${columns === 2 ? "aspect-[28/19]" : "h-60 min-[850px]:h-[clamp(170px,16vw,275px)]"}`}
						>
							<Image
								src={box.image.src}
								alt={box.image.alt}
								fill
								sizes={columns === 2 ? "(min-width: 850px) 44vw, 100vw" : "(min-width: 850px) 30vw, 100vw"}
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
