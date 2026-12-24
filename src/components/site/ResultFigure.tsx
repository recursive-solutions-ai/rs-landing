import type { CaseStudy } from "@/data/case-studies"

/**
 * A case study's headline figure over its label, in one element so the two never
 * separate. `after` continues the label; `as="p"` is for a section that already
 * has its heading.
 */
export function ResultFigure({ study, after, as: Tag = "h3" }: { study: CaseStudy; after?: string; as?: "h3" | "p" }) {
	return (
		<Tag className="my-4 text-[clamp(2.625rem,4.5vw,5.125rem)] font-semibold leading-none tracking-[-0.05em] text-primary">
			{study.figure}
			<span className="mt-3 block text-lg font-bold tracking-normal text-base-content md:text-[19px]">
				{after ? `${study.label} ${after}` : study.label}
			</span>
		</Tag>
	)
}
