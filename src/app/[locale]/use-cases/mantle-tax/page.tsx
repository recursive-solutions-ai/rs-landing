import type { Metadata } from 'next'
import { CaseStudyPage } from '@/components/case-study/CaseStudyPage'
import {
	BeforeAfterTable,
	ComparedDates,
	ExternalLink,
	INLINE_LINK,
	MoreDetail,
	NOTE,
	Panel,
	SIDE_BY_SIDE,
	STORY_H3,
	STORY_H4,
	Screenshot,
	SideFigure,
	StatRow,
	StoryList,
	StorySection,
	TEXT,
} from '@/components/case-study/story'
import { LEAD, TEXT_LINK } from '@/components/site/blocks'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/mantle-tax', locale, {
		title: 'Mantle Tax Solutions: built to be found by AI',
		description:
			'A website rebuild that made Mantle Tax Solutions™ machine-readable: AI visibility audit score from 32 to 64 and structured data on 31 of 31 pages.',
		type: 'article',
	})
}

type Shot = { src: string, label: string, note: string, alt: string, caption: string, link?: [string, string] }
const comparisons: { heading: string, before: Shot, after: Shot }[] = [
	{
		heading: 'Homepage',
		before: { src: 'website-before', label: 'Before', note: 'WordPress / Divi', alt: 'Old Mantle Tax homepage: large centered logo, a two-item menu, an italic mission line over a green gradient, and a Book Free Discovery Call button', caption: 'A logo, a mission statement, and a button. No heading, no location, and no mention of the Enrolled Agent credential.' },
		after: { src: 'website-after', label: 'After', note: 'The rebuilt website', alt: 'New Mantle Tax homepage with the headline Your financial world, finally connected, a Start the conversation button, a phone number, and a three-step Where should you start? selector', caption: 'One clear promise, a plain-language explanation, the phone number, and a short selector that routes each visitor to the right service.', link: ['https://www.mantletax.com/', 'Visit the after website'] },
	},
	{
		heading: 'Services',
		before: { src: 'services-before', label: 'Before', note: 'Three homepage tiles', alt: 'Old Our Services section: three stock photos captioned Tax Advisory Services, Tax Filing, and Financial Reporting, each with one sentence', caption: 'Every service was a stock photo and one sentence, with nowhere to click through. An AI asked “What is the Mantle Blueprint?” found nothing.' },
		after: { src: 'services-after', label: 'After', note: 'A page per service', alt: 'New Mantle Blueprint page with the headline One page. One hour. A picture you can act on., a short explanation, and a photo of two people reviewing a document', caption: 'The Blueprint now has its own page: what it is, who it is for, the four steps, and five answered questions marked up for AI.', link: ['https://www.mantletax.com/blueprint', 'Visit the Blueprint page'] },
	},
]
const principles = [
	['Say who, what, and where', '“Enrolled Agent” on every marketing page; Columbus and Central Ohio on the home and About pages.'],
	['One page, one job', 'Each page has one heading, a unique title, and a description naming the service. Was 0 of 15; now 31 of 31.'],
	['Built to be quoted', 'Short, plain-language answers that an AI assistant can lift word for word and credit to the firm.'],
]
const rebuild = [
	['The firm describes itself', 'Every page now carries a machine-readable record of the firm: legal entity, phone, Columbus and Central Ohio service area, social profiles, six areas of expertise, and a link to Hava’s own record with six professional credentials, Enrolled Agent first.'],
	['Every service answers real questions', 'New pages for the Blueprint, Representation & Cleanup, Tax Filing, the Ecosystem, and About, each opening with who it is for and answering what clients actually ask: “I got an IRS notice. What do I do first?” “I already have a CPA. Is this still worth it?”'],
	['Every article has a credentialed author', 'All 18 articles were migrated with Hava’s byline, an author page listing her credentials, and their original publish dates, so years of writing now count toward her expertise instead of an anonymous admin.'],
] as const
const machineSteps = [
	['Name the firm and its founder', 'One record for the business, linked to one record for Hava and her credentials, so AI engines tie the right services and credentials to the right firm.'],
	['Answer the questions clients ask', 'Twenty question-and-answer pairs across three service pages and four articles, marked up so an assistant knows exactly which text answers which question.'],
	['Define the signature offers', 'The Blueprint, Ecosystem, Compass, Atlas, and Journey each have a definition on the firm’s own domain. Before, searches for them returned nothing.'],
] as const
const blueprintQuestions = ['What is the Mantle Blueprint™?', 'What happens after the Blueprint?', 'What is the difference between tax filing and tax strategy?', 'I already have a CPA. Is this still worth it?', 'Can you tell me how much I will save?']
const schemaExcerpt = `{
  "@type": "AccountingService",
  "name": "Mantle Tax Solutions™",
  "legalName": "The Mantle Group LLC",
  "telephone": "+16146184556",
  "areaServed": ["Columbus", "Central Ohio"],
  "founder": { "name": "Hava Laudon" },
  "knowsAbout": ["Tax strategy", "IRS representation", …]
}`
const scores = [
	['AI search readiness', '30', '80'],
	['On-page content', '22', '82'],
	['Technical foundation', '45', '85'],
	['Entity, local & brand', '18', '55'],
	['Performance (mobile)', '60', '69'],
	['Authority & visibility', '15', '15'],
] as const
const siteStats = [
	['Homepage weight', '8.7 → 0.9', 'MB, 90% lighter'],
	['Desktop performance', '81 → 99', 'Lighthouse score'],
	['Accessibility', '68 → 96', 'Lighthouse score'],
	['Images with alt text', '3 of 10 → all', 'Old homepage vs. entire new site'],
] as const

function ComparisonShot({ shot }: { shot: Shot }) {
	return (
		<div className="min-w-0">
			<div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
				<h4 className={STORY_H4}>{shot.label}</h4>
				<span>{shot.note}</span>
			</div>
			<Screenshot
				src={`/use-cases/mantle-tax/${shot.src}.webp`}
				alt={shot.alt}
				width={1400}
				height={950}
				label={`View ${shot.label.toLowerCase()} screenshot full size (opens in a new tab)`}
				sizes="(min-width: 850px) 43vw, 100vw"
				hint="View full-size screenshot"
			>
				{shot.caption}
				{shot.link ? (
					<>
						{' '}
						<ExternalLink href={shot.link[0]} className={`${INLINE_LINK.light} mt-2 block w-fit`}>{shot.link[1]}</ExternalLink>
					</>
				) : null}
			</Screenshot>
		</div>
	)
}

export default async function MantleTaxPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<CaseStudyPage
			locale={locale}
			heading="A trusted advisor. Now AI knows her name."
			body="Mantle’s old website never said what the firm does, where it works, or that its founder is an Enrolled Agent, so AI assistants filled in the blanks from LinkedIn. We rebuilt the site so every page tells people, and the machines that answer their questions, exactly who Mantle is."
			facts={[
				['Customer', 'Mantle Tax Solutions™'],
				['Location', 'Columbus & Central Ohio'],
				['Business', 'Tax strategy & advisory'],
				['Scope', 'Website · AI visibility · Content migration'],
			]}
			action={<ExternalLink href="https://www.mantletax.com/" className={TEXT_LINK.dark}>Visit Mantle Tax Solutions</ExternalLink>}
			image={{
				src: '/use-cases/mantle-tax/hava-laudon.webp',
				alt: 'Hava Laudon, Enrolled Agent and founder of Mantle Tax Solutions',
				width: 1400,
				height: 1493,
				caption: 'Hava Laudon, EA, founder of Mantle Tax Solutions.',
			}}
			results={[
				{ figure: '32 → 64', label: 'AI visibility audit score', note: 'Same 100-point checklist, before and after launch' },
				{
					figure: CASE_STUDIES.mantleTax.figure,
					label: 'Pages AI can read as a firm',
					note: 'Structured data naming the firm, founder, and service area. Was 0.',
				},
				{ figure: '0 → 20', label: 'Answers marked up for AI', note: 'Question-and-answer pairs across service pages and articles' },
			]}
			resultsNote={
				<>
					Baseline audit September 6, 2026 on the old WordPress site; re-run September 23 on the new site, with redirects verified September 24.{' '}
					<a href="#evidence" className={INLINE_LINK.light}>See the full comparison</a>
				</>
			}
			sections={[
				['The starting point', 'starting-point'],
				['The rebuild', 'rebuild'],
				['Before & after', 'before-after'],
				['What AI reads now', 'machine-view'],
				['Results & evidence', 'evidence'],
			]}
		>
			<StorySection id="starting-point" heading="The expertise was real. To AI, it was invisible." side={null}>
				<p className={LEAD}>Mantle Tax Solutions is a Central Ohio tax strategy firm led by Enrolled Agent Hava Laudon. More and more of her future clients start by asking ChatGPT, Perplexity, or Google’s AI Overviews who to call.</p>
				<p className={`${LEAD} mt-5`}>The old WordPress site gave those engines almost nothing to work with: no service pages, no About page, no FAQ, no structured data, and articles signed “admin.” The firm’s signature offer, the Mantle Blueprint™, had no answer anywhere on the web.</p>
				<Panel className="mt-8">
					<h3 className={STORY_H4}>Three questions an AI needs answered before it recommends anyone</h3>
					<ul className="mt-3 space-y-2">
						<li>Who is this firm, and who runs it?</li>
						<li>What is she credentialed to do, and where does she work?</li>
						<li>What does each service actually answer for a client?</li>
					</ul>
				</Panel>
			</StorySection>

			<StorySection
				id="rebuild"
				slate
				heading="From a brochure to the source of truth."
				side={null}
			>
				<StoryList items={rebuild} />
				<Panel onSlate className="mt-6">
					<h3 className={STORY_H3}>33 old links. 33 new homes.</h3>
					<p className={`${TEXT} mt-4`}>Every old WordPress address, including all 18 article links, now redirects to its new page. Links already sitting in search results, AI answers, emails, and social posts keep working, and search engines carry each page’s standing forward.</p>
					<p className={`${TEXT} mt-4`}>All 16 AI crawlers we tested are welcome, and the firm can change that policy from its portal without a developer.</p>
				</Panel>
			</StorySection>

			<StorySection id="before-after" heading="Same firm. Finally says what it does.">
				<p className={`${LEAD} mt-5`}>The new site leads with the promise, the credential, and a clear first step, and gives every service its own page instead of a stock-photo tile.</p>
				{comparisons.map(({ heading, before, after }) => (
					<div key={heading}>
						<h3 className={`${STORY_H3} mt-12`}>{heading}</h3>
						<div className={`${SIDE_BY_SIDE} mt-5`}>
							<ComparisonShot shot={before} />
							<ComparisonShot shot={after} />
						</div>
					</div>
				))}
				<div className="mt-12 grid gap-6 border-t border-base-content/40 pt-6 min-[850px]:grid-cols-3">
					{principles.map(([title, text]) => (
						<div key={title}>
							<h3 className={STORY_H4}>{title}</h3>
							<p className="mt-2">{text}</p>
						</div>
					))}
				</div>
				<p className={`${NOTE} mt-8`}>Before: captures of the old WordPress site, September 15, 2026. The old site is no longer live; its addresses redirect to the new pages. After: live site, September 24, 2026.</p>
			</StorySection>

			<StorySection
				id="machine-view"
				heading="Written for people. Labeled for machines."
				side={
					<>
						<p className={`${LEAD} mt-5`}>AI assistants don’t look at a website the way a visitor does. They read the words and the labels underneath them. Now those labels say exactly who Mantle is, on every page.</p>
						<SideFigure figure="16 of 16" label="AI crawlers allowed in" note="Including those behind ChatGPT, Claude, Perplexity, Google, Bing, and Apple." />
					</>
				}
			>
				<StoryList numbered items={machineSteps} />
				<h3 className={`${STORY_H3} mt-6`}>What an AI reads on every page</h3>
				<p className={`${TEXT} mt-3`}>An excerpt of the structured data behind every page on mantletax.com. Visitors never see it; AI engines read it first.</p>
				<pre tabIndex={0} role="region" aria-label="Structured data excerpt" className="mt-5 overflow-x-auto rounded-[3px] bg-base-200 p-5 font-mono text-sm leading-relaxed focus-ring-light"><code>{schemaExcerpt}</code></pre>
				<MoreDetail summary="See the Blueprint questions AI can now answer">
					<ul className="space-y-3">
						{blueprintQuestions.map((question) => <li key={question}>{question}</li>)}
					</ul>
				</MoreDetail>
			</StorySection>

			<StorySection id="evidence" slate heading="Everything a website can fix, fixed.">
				<p className={`${LEAD} mt-5`}>We re-ran the same audit checklist used on the old site. The on-site scores roughly doubled or better. Authority, which is earned off-site through reviews and listings, has not moved yet, and we scored it that way on purpose.</p>
				<ComparedDates before={['Before launch', 'September 6, 2026 · WordPress']} after={['After launch', 'September 23, 2026 · Growth Engine']} />
				<BeforeAfterTable
					caption="AI visibility audit · scores out of 100"
					firstColumn="Category"
					rows={scores}
					total={['Overall', '32', '64']}
				/>
				<p className={`${NOTE} mt-5`}>
					<strong>The full picture:</strong> search indexes still held the old site on September 23, so AI answers named the firm in only 2 of 7 sample questions and quoted the new content in none. That is normal this early. Local questions also need a public address and Google Business Profile, which are next.
				</p>
				<h3 className={`${STORY_H3} mt-14`}>A site that loads fast. And works for everyone.</h3>
				<p className={`${TEXT} mt-3`}>AI crawlers don’t wait for a page to paint, but people and Google do. The rebuild made the site lighter, faster on desktop, and easier to use with assistive technology.</p>
				<StatRow stats={siteStats} />
				<Panel onSlate className="mt-10">
					<h4 className={STORY_H3}>Launch is the starting line.</h4>
					<p className={`${TEXT} mt-4`}>The website now does its half of the job: every page states who the firm is, who runs it, and what each service answers. As AI engines re-crawl the site, those answers are what they will find and quote.</p>
					<p className={`${TEXT} mt-4`}>The other half is off-site: a verified Google Business Profile, directory listings, and client reviews. The 90-day goal is for AI assistants to name Mantle in at least 4 of the same 7 client questions.</p>
					<p className={`${NOTE} mt-4`}>This describes the goal, not a forecast. Leads and bookings need to be measured separately.</p>
				</Panel>
				<MoreDetail summary="How we measured this">
					<p>Source: Recursive Solutions AI visibility audit. The September 6 baseline sampled 15 pages of the old WordPress site; the September 23 re-run fetched and parsed all 31 pages in the new sitemap for titles, descriptions, headings, structured data, word count, and alt text. The legacy redirect map was re-tested on production on September 24: 33 of 33 old addresses land on a working page.</p>
					<p>Category scores other than Performance are checklist assessments, applied the same way on both dates, not tool measurements. The overall score is the plain average of the six. Performance is the median of three Lighthouse 12 mobile runs; desktop is a single run.</p>
					<p>The AI answer sample is seven client-style prompts run through one engine’s web search on September 23. ChatGPT, Perplexity, and Google AI Overviews were not sampled. These results measure what the site gives AI engines; they do not yet show rankings, leads, or revenue.</p>
				</MoreDetail>
			</StorySection>
		</CaseStudyPage>
	)
}
