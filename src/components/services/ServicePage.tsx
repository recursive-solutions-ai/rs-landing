import { ClosingSection } from "@/components/site/ClosingSection"
import { PageIntro } from "@/components/site/PageIntro"
import { ResultSection, type Result } from "@/components/site/ResultSection"
import { TitledListSection, type TitledItem } from "@/components/site/TitledListSection"
import { CtaButton, PageFrame } from "@/components/site/blocks"

// Shared layout for the Launch, Grow and Operate pages, worded as section 6 of
// the December 23 brief: intro, what is included, one result, the closing section.

export function ServicePage({
	intro,
	included,
	result,
	locale,
}: {
	intro: Omit<Parameters<typeof PageIntro>[0], "action">
	included: ReadonlyArray<TitledItem>
	result: Result
	locale: string
}) {
	return (
		<PageFrame>
			<PageIntro {...intro} action={<CtaButton locale={locale} surface="dark" />} />
			<TitledListSection id="service-included" heading={"What\u2019s included"} items={included} />
			<ResultSection result={result} locale={locale} />
			<ClosingSection locale={locale} />
		</PageFrame>
	)
}
