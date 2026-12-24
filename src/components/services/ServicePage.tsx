import Image from "next/image"
import Link from "next/link"
import { ClosingSection } from "@/components/site/ClosingSection"
import { PageIntro } from "@/components/site/PageIntro"
import { ResultFigure } from "@/components/site/ResultFigure"
import { CtaButton, H2, H3, H3_SMALL, PageFrame, SECTION, SPLIT, TEXT_LINK } from "@/components/site/blocks"
import type { CaseStudy } from "@/data/case-studies"
import { localizedPath } from "@/lib/i18n-utils"

// Shared layout for the Launch, Grow and Operate pages, worded as section 6 of
// the December 23 brief: intro, what is included, one result, the closing section.

export interface ServiceResult {
	study: CaseStudy
	/** Words that finish the figure's label on this page only. */
	after?: string
	link: string
	/** The client's own site, only where it shows the work behind the figure. */
	image?: { src: string; alt: string; width: number; height: number }
}

export function ServicePage({
	intro,
	included,
	result,
	locale,
}: {
	intro: Omit<Parameters<typeof PageIntro>[0], "action">
	included: ReadonlyArray<{ title: string; body: string }>
	result: ServiceResult
	locale: string
}) {
	return (
		<PageFrame>
			<PageIntro {...intro} action={<CtaButton locale={locale} surface="dark" />} />
			<section aria-labelledby="service-included-h" className={`${SECTION} ${SPLIT}`}>
				<h2 id="service-included-h" className={H2}>
					What&rsquo;s included
				</h2>
				<ul className="min-w-0">
					{included.map((item) => (
						<li key={item.title} className="border-t border-base-content/40 py-6">
							<h3 className={H3_SMALL}>{item.title}</h3>
							<p className="mt-3 max-w-[52ch]">{item.body}</p>
						</li>
					))}
				</ul>
			</section>
			<section aria-labelledby="service-result-h" className="bg-base-200">
				<div className={`${SECTION} ${result.image ? `${SPLIT} min-[850px]:items-center` : ""}`}>
					<div className="min-w-0">
						<h2 id="service-result-h" className={H3}>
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
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
