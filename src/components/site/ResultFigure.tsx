import type { CaseStudy } from "@/data/case-studies"

/** A case study's headline figure over its label, in one heading so the two never separate. */
export function ResultFigure({ study }: { study: CaseStudy }) {
	return (
		<h3 className="my-4 text-[clamp(2.625rem,4.5vw,5.125rem)] font-semibold leading-none tracking-[-0.05em] text-primary">
			{study.figure}
			<span className="mt-3 block text-lg font-bold tracking-normal text-base-content md:text-[19px]">{study.label}</span>
		</h3>
	)
}
