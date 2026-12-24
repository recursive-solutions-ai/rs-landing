import Link from "next/link"
import { ClosingSection } from "@/components/site/ClosingSection"
import { LinkBoxes, type LinkBox } from "@/components/site/LinkBoxes"
import { PageIntro } from "@/components/site/PageIntro"
import { ResultSection, type Result } from "@/components/site/ResultSection"
import { TitledListSection, type TitledItem } from "@/components/site/TitledListSection"
import { CtaButton, H2, H3, PageFrame, SECTION, SHELL, TEXT_LINK } from "@/components/site/blocks"
import { localizedPath } from "@/lib/i18n-utils"

// Shared layout for the industry pages, worded as section 7 of the December 23
// brief. Every page has the intro, a three-step example and the closing section;
// the sections between are the ones the brief gives that page. Server-rendered.

/** One situation from this kind of business and the three things we do about it. */
interface Example {
	heading: string
	steps: readonly [TitledItem, TitledItem, TitledItem]
}

function ExampleSection({ example }: { example: Example }) {
	return (
		<section aria-labelledby="industry-example-h" className={SECTION}>
			<h2 id="industry-example-h" className={`${H2} mb-9 max-w-[24ch]`}>
				{example.heading}
			</h2>
			<ol>
				{example.steps.map((step, i) => (
					<li
						key={step.title}
						className="grid grid-cols-[35px_1fr] gap-x-[15px] border-t border-base-content/40 py-8 min-[850px]:grid-cols-[6%_40%_1fr] min-[850px]:gap-x-[2%]"
					>
						<span aria-hidden="true" className="font-bold text-primary">
							{String(i + 1).padStart(2, "0")}
						</span>
						<h3 className={`${H3} min-w-0`}>{step.title}</h3>
						<p className="col-start-2 mt-3 min-w-0 min-[850px]:col-start-3 min-[850px]:mt-0">{step.body}</p>
					</li>
				))}
			</ol>
		</section>
	)
}

export function IndustryPage({
	intro,
	example,
	firms,
	setup,
	result,
	questions,
	parent,
	locale,
}: {
	intro: Omit<Parameters<typeof PageIntro>[0], "action">
	example: Example
	/** "Find your kind of firm": the pages under this one. */
	firms?: ReadonlyArray<LinkBox>
	/** "What we set up": the services this kind of business uses, in Launch, Grow, Operate order. */
	setup?: ReadonlyArray<TitledItem>
	result?: Result
	/** "Common questions": the question is the title, the answer the body. */
	questions?: ReadonlyArray<TitledItem>
	/** The page this one sits under, linked just before the closing section. */
	parent?: { label: string; href: string }
	locale: string
}) {
	return (
		<PageFrame>
			<PageIntro {...intro} action={<CtaButton locale={locale} surface="dark" />} />
			<ExampleSection example={example} />
			{firms ? (
				<section aria-labelledby="industry-firms-h" className={SECTION}>
					<h2 id="industry-firms-h" className={`${H2} mb-9`}>
						Find your kind of firm
					</h2>
					<LinkBoxes boxes={firms} locale={locale} />
				</section>
			) : null}
			{setup ? <TitledListSection id="industry-setup" heading="What we set up" items={setup} /> : null}
			{result ? <ResultSection result={result} locale={locale} /> : null}
			{questions ? <TitledListSection id="industry-questions" heading="Common questions" items={questions} /> : null}
			{parent ? (
				<div className="border-t border-base-300">
					<div className={`${SHELL} py-6`}>
						<Link href={localizedPath(parent.href, locale)} className={TEXT_LINK.light}>
							{parent.label}
						</Link>
					</div>
				</div>
			) : null}
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
