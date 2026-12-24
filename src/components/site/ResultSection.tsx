import Image from "next/image"
import Link from "next/link"
import type { CaseStudy } from "@/data/case-studies"
import { localizedPath } from "@/lib/i18n-utils"
import { H3, SECTION, SPLIT, TEXT_LINK } from "./blocks"
import { ResultFigure } from "./ResultFigure"

export interface Result {
	study: CaseStudy
	/** Words that finish the figure's label on this page only. */
	after?: string
	link: string
	/** The client's own site, only where it shows the work behind the figure. */
	image?: { src: string; alt: string; width: number; height: number }
}

/** One client result: the client, the headline figure and a link to the case study. */
export function ResultSection({ result, locale }: { result: Result; locale: string }) {
	return (
		<section aria-labelledby="result-h" className="bg-base-200">
			<div className={`${SECTION} ${result.image ? `${SPLIT} min-[850px]:items-center` : ""}`}>
				<div className="min-w-0">
					<h2 id="result-h" className={H3}>
						{result.study.client}
					</h2>
					<ResultFigure as="p" study={result.study} after={result.after} />
					<Link href={localizedPath(result.study.href, locale)} className={TEXT_LINK.light}>
						{result.link}
					</Link>
				</div>
				{result.image ? (
					<Image
						{...result.image}
						alt={result.image.alt}
						sizes="(min-width: 850px) 44vw, 100vw"
						className="h-auto w-full min-w-0 rounded-[3px] border border-base-300"
					/>
				) : null}
			</div>
		</section>
	)
}
