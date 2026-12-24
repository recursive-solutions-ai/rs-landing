import Image from "next/image"
import { ClosingSection } from "@/components/site/ClosingSection"
import { CARD_GRID, FIGURE, H2, INLINE_LINK, LEAD, PageFrame, SHELL } from "@/components/site/blocks"
import { STORY } from "./story"

// Shared layout for the case studies: intro with the customer details, headline
// results, links to the story's sections, the story itself, the closing section.
// The story is built from the pieces in `story.tsx`.

export interface CaseStudyResult {
	figure: string
	label: string
	note: React.ReactNode
}

export function CaseStudyPage({
	locale,
	heading,
	body,
	facts,
	action,
	image,
	results,
	resultsNote,
	sections,
	children,
}: {
	locale: string
	heading: string
	body: string
	/** Customer details, as label and value. */
	facts: ReadonlyArray<readonly [label: string, value: React.ReactNode]>
	/** Link to the client's site, under the details. */
	action?: React.ReactNode
	/** A portrait photo is cropped; a screenshot keeps its shape. */
	image?: { src: string; alt: string; width: number; height: number; caption: string }
	results: ReadonlyArray<CaseStudyResult>
	/** How the results were measured, or a link to it. */
	resultsNote: React.ReactNode
	/** Anchor links to `StorySection`s: the link text and the section's id. */
	sections: ReadonlyArray<readonly [label: string, id: string]>
	children: React.ReactNode
}) {
	return (
		<PageFrame>
			<article>
				<header className="bg-neutral text-neutral-content">
					<div
						className={`${STORY} grid gap-10 ${image ? "min-[850px]:grid-cols-[1.2fr_1fr] min-[850px]:items-center min-[850px]:gap-[5vw]" : ""}`}
					>
						<div className="min-w-0">
							<h1 className={`${H2} max-w-[19ch]`}>{heading}</h1>
							<p className={`${LEAD} mt-6 text-neutral-content/90`}>{body}</p>
							<dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-neutral-content/30 pt-6">
								{facts.map(([label, value]) => (
									<div key={label} className="min-w-0">
										<dt className="text-sm text-neutral-content/80">{label}</dt>
										<dd className="mt-1 font-bold">{value}</dd>
									</div>
								))}
							</dl>
							{action ? <div className="mt-6">{action}</div> : null}
						</div>
						{image ? (
							<figure className="min-w-0">
								<Image
									src={image.src}
									alt={image.alt}
									width={image.width}
									height={image.height}
									preload
									sizes="(min-width: 850px) 40vw, 100vw"
									className={`w-full rounded-[3px] ${image.height > image.width ? "aspect-[5/4] object-cover min-[850px]:aspect-[4/5]" : "h-auto"}`}
								/>
								<figcaption className="mt-3 text-sm text-neutral-content/80">{image.caption}</figcaption>
							</figure>
						) : null}
					</div>
				</header>

				<section aria-label="Results at a glance" className="bg-base-200">
					<div className={STORY}>
						<div className={CARD_GRID}>
							{results.map((result) => (
								<div key={result.label} className="min-w-0 border-t border-base-content/40 pt-5">
									<p className={FIGURE}>{result.figure}</p>
									<h2 className="mt-3 text-lg font-bold">{result.label}</h2>
									<div className="mt-2 max-w-[42ch]">{result.note}</div>
								</div>
							))}
						</div>
						<p className="mt-10 max-w-[75ch] text-sm">{resultsNote}</p>
					</div>
				</section>

				<nav aria-label="In this use case">
					<div className={`${SHELL} flex flex-wrap items-center gap-x-8 py-3`}>
						<span className="py-2.5 text-base-content/75">In this story</span>
						{sections.map(([label, id]) => (
							<a key={id} href={`#${id}`} className={`${INLINE_LINK.light} py-2.5`}>
								{label}
							</a>
						))}
					</div>
				</nav>

				{children}
			</article>
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
