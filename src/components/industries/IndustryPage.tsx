import Link from "next/link"
import { ClosingSection } from "@/components/site/ClosingSection"
import { PageIntro } from "@/components/site/PageIntro"
import { CtaButton, H2, H3, PageFrame, SECTION, TEXT_LINK } from "@/components/site/blocks"
import { localizedPath } from "@/lib/i18n-utils"

// Shared layout for the 2027 Industries hub and industry pages (V5.4 prototype):
// a navy intro, one numbered list, the closing section. Server-rendered. Each
// industry page passes its copy; the hub reuses the intro and the numbered list.

export interface IndustryLink {
	label: string
	href: string
}

export interface IndustryListItem {
	title: string
	body: string
	link: IndustryLink
}

/** A numbered list of rows, each with a heading, a short body and one link. */
export function IndustryList({
	id,
	heading,
	items,
	locale,
}: {
	id: string
	heading: string
	items: ReadonlyArray<IndustryListItem>
	locale: string
}) {
	const headingId = `${id}-h`
	return (
		<section aria-labelledby={headingId} className={SECTION}>
			<h2 id={headingId} className={`${H2} mb-9 max-w-[24ch]`}>
				{heading}
			</h2>
			<ol>
				{items.map((item, i) => (
					<li
						key={item.title}
						className="grid grid-cols-[35px_1fr] gap-x-[15px] border-t border-base-content/40 py-8 min-[850px]:grid-cols-[6%_40%_1fr] min-[850px]:gap-x-[2%]"
					>
						<span aria-hidden="true" className="font-bold text-primary">
							{String(i + 1).padStart(2, "0")}
						</span>
						<h3 className={`${H3} min-w-0`}>
							{item.title}
						</h3>
						<div className="col-start-2 min-w-0 min-[850px]:col-start-3">
							<p className="mb-3 mt-3 min-[850px]:mt-0">{item.body}</p>
							<Link href={localizedPath(item.link.href, locale)} className={TEXT_LINK.light}>
								{item.link.label}
							</Link>
						</div>
					</li>
				))}
			</ol>
		</section>
	)
}

/** An industry page: intro, one situation with three numbered tasks, the closing section. */
export function IndustryPage({
	intro,
	situation,
	locale,
}: {
	intro: Omit<Parameters<typeof PageIntro>[0], "action">
	situation: { heading: string; tasks: readonly [IndustryListItem, IndustryListItem, IndustryListItem] }
	locale: string
}) {
	return (
		<PageFrame>
			<PageIntro {...intro} action={<CtaButton locale={locale} surface="dark" />} />
			<IndustryList id="industry-situation" heading={situation.heading} items={situation.tasks} locale={locale} />
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
