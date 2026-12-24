import type { CaseStudy } from "@/data/case-studies"
import { FIGURE } from "./blocks"

/**
 * A case study's headline figure over its label, in one element so the two never
 * separate. `after` continues the label; `as="p"` is for a section that already
 * has its heading.
 */
export function ResultFigure({ study, after, as: Tag = "h3" }: { study: CaseStudy; after?: string; as?: "h3" | "p" }) {
	return (
		<Tag className={`${FIGURE} my-4`}>
			{study.figure}
			<span className="mt-3 block text-lg font-bold tracking-normal text-base-content md:text-[19px]">
				{after ? `${study.label} ${after}` : study.label}
			</span>
		</Tag>
	)
}
