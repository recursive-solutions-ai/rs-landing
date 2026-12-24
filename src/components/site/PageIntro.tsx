import type { StaticImageData } from "next/image"
import { ContentImage } from "@/components/ui/ContentImage"
import { H1, LEAD, SECTION } from "./blocks"

/** Navy page intro; with an image it splits into copy and photo from 850px. */
export function PageIntro({
	heading,
	body,
	action,
	image,
}: {
	heading: string
	body?: string
	/** Button under the copy. */
	action?: React.ReactNode
	image?: { src: StaticImageData | string; alt: string }
}) {
	return (
		<section aria-labelledby="page-intro-h" className="bg-neutral text-neutral-content">
			<div
				className={`${SECTION} grid gap-[30px] ${image ? "min-[850px]:grid-cols-2 min-[850px]:items-center min-[850px]:gap-[5vw]" : ""}`}
			>
				<div className="min-w-0">
					<h1 id="page-intro-h" className={`${H1} max-w-[19ch]`}>
						{heading}
					</h1>
					{body ? <p className={`${LEAD} mt-6 text-neutral-content/90`}>{body}</p> : null}
					{action ? <div className="mt-8">{action}</div> : null}
				</div>
				{image ? (
					<div className="relative h-[clamp(180px,52vw,425px)] min-w-0 overflow-hidden rounded-[3px] min-[850px]:h-[clamp(280px,33vw,530px)]">
						<ContentImage src={image.src} alt={image.alt} fill preload sizes="(min-width: 850px) 44vw, 100vw" className="object-cover" />
					</div>
				) : null}
			</div>
		</section>
	)
}
