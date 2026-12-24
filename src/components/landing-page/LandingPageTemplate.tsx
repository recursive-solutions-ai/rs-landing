import type { ReactNode } from "react"
import { ContactForm, ContactFormUnavailable } from "@/components/contact/ContactForm"
import { PageIntro } from "@/components/site/PageIntro"
import { ResultSection } from "@/components/site/ResultSection"
import { TitledListSection } from "@/components/site/TitledListSection"
import { CtaButton, H2, H3_SMALL, LEAD, PageFrame, SECTION, SPLIT } from "@/components/site/blocks"
import { CASE_STUDIES } from "@/data/case-studies"
import type { PublicContactForm } from "@/lib/contact-form"
import type { ContactFormMode } from "@/lib/contact-form-mode"
import { parseLandingMarkdown, plainText, type TextBlock, type TextSection, type TitledItem } from "@/lib/landing-page-content"
import type { LandingPageData } from "@/lib/landing-pages"
import { InlineMarkdown } from "./InlineMarkdown"

function Blocks({ blocks }: { blocks: TextBlock[] }): ReactNode {
	return blocks.map((block, i) => {
		if (block.type === "p") return <p key={i}><InlineMarkdown text={block.text} /></p>
		if (block.type === "h3") return <h3 key={i} className={`${H3_SMALL} pt-2`}>{plainText(block.text)}</h3>
		return (
			<ul key={i} className="list-disc space-y-2 pl-6 marker:text-primary">
				{block.items.map((item, j) => (
					<li key={j}><InlineMarkdown text={item} /></li>
				))}
			</ul>
		)
	})
}

/** A heading beside running text: the problem, the local section and any section the template does not know. */
function TextBand({ id, section }: { id: string; section: TextSection }) {
	return (
		<section aria-labelledby={id} className={`${SECTION} ${SPLIT}`}>
			<h2 id={id} className={H2}>
				{plainText(section.heading)}
			</h2>
			<div className="min-w-0 max-w-[62ch] space-y-4">
				<Blocks blocks={section.blocks} />
			</div>
		</section>
	)
}

const toItems = (items: TitledItem[]) => items.map(({ title, text }) => ({ title: plainText(title), body: plainText(text) }))

/** A landing page written on the platform, in the site's own sections. The contact form is the one on `/contact`. */
export function LandingPageTemplate({
	page,
	locale,
	form,
	mode,
}: {
	page: LandingPageData
	locale: string
	form: PublicContactForm | null
	mode: ContactFormMode
}) {
	const { headline, subheadline, problem, services, process, local, faq, extras } = parseLandingMarkdown(page.content)
	const extraBands = (placement: "before" | "after") =>
		extras
			.filter((extra) => extra.placement === placement)
			.map((extra, i) => <TextBand key={i} id={`landing-${placement}-${i}-h`} section={extra} />)

	return (
		<PageFrame>
			<PageIntro
				heading={plainText(headline ?? page.title)}
				body={subheadline ? plainText(subheadline) : undefined}
				action={<CtaButton locale={locale} surface="dark" />}
				image={page.heroImageUrl ? { src: page.heroImageUrl, alt: "" } : undefined}
			/>
			{problem ? <TextBand id="landing-problem-h" section={problem} /> : null}
			{extraBands("before")}
			{services?.items.length ? (
				<TitledListSection id="landing-services" heading={plainText(services.heading)} items={toItems(services.items)} />
			) : null}
			{process?.steps.length ? (
				<TitledListSection id="landing-process" heading={plainText(process.heading)} items={toItems(process.steps)} />
			) : null}
			<ResultSection result={{ study: CASE_STUDIES.roadmapTax, link: "See the Roadmap project" }} locale={locale} />
			{local ? <TextBand id="landing-local-h" section={local} /> : null}
			{extraBands("after")}
			{faq?.items.length ? (
				<TitledListSection
					id="landing-questions"
					heading={plainText(faq.heading)}
					items={toItems(faq.items.map(({ question, answer }) => ({ title: question, text: answer })))}
				/>
			) : null}
			<section id="contact" aria-labelledby="landing-contact-h" className="bg-base-200">
				<div className={`${SECTION} ${SPLIT}`}>
					<div className="min-w-0">
						<h2 id="landing-contact-h" className={H2}>
							Tell us what&rsquo;s on your plate.
						</h2>
						<p className={`${LEAD} mt-6`}>Our team will reply within one business day.</p>
					</div>
					{form ? <ContactForm form={form} mode={mode} labelledBy="landing-contact-h" /> : <ContactFormUnavailable />}
				</div>
			</section>
		</PageFrame>
	)
}
