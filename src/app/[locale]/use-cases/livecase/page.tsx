import type { Metadata } from 'next'
import { CaseStudyPage } from '@/components/case-study/CaseStudyPage'
import {
	BeforeAfterTable,
	ExternalLink,
	INLINE_LINK,
	MoreDetail,
	STORY_H3,
	STORY_H4,
	Screenshot,
	StatRow,
	StoryList,
	StorySection,
	TEXT,
	Testimonial,
} from '@/components/case-study/story'
import { LEAD } from '@/components/site/blocks'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/livecase', locale, {
		title: 'LiveCase: a blog found by Google and AI assistants',
		description:
			'LiveCase moved its blog onto Growth Engine. Google blog clicks per day rose from 5.0 to 11.4 (2.3×) and visits from AI assistants from 8 to 43.',
		type: 'article',
	})
}

const languages = ['English', 'Spanish', 'French', 'Portuguese']
const engine = [
	['Generate', 'Posts written for LiveCase’s subject matter and audience of educators and MBA programs.'],
	['Translate', 'Every post is translated into Spanish, French and Portuguese, so the blog reaches educators in their own language.'],
	['Index', 'New pages are submitted and tracked so Google knows they exist.'],
	['Monitor', 'Search Console and analytics are watched continuously, so a page that stalls or breaks gets noticed.'],
	['Improve', 'Existing posts are refined over time, and what the data shows shapes what gets written next.'],
] as const
const results = [
	['Blog clicks from Google, per day', '5.0', '11.4 (2.3×)'],
	['Blog impressions, per day', '651', '1,058 (+63%)'],
	['Blog click rate', '0.77%', '1.08%'],
	['Blog share of all site clicks from Google', '38%', '52%'],
	['Whole-site Google clicks, per day', '13.1', '21.8 (+67%)'],
	['Pages indexed by Google', '78', '127'],
	['Unpaid search visits (GA4)', '279', '801 (+187%)'],
	['Visits from AI assistants', '8', '43 (5×)'],
] as const
const aiChecks = [
	['Perplexity', '27 of 50', 'answers mention LiveCase'],
	['ChatGPT', '15 of 45', 'answers mention LiveCase'],
	['Google AI Mode', '16 of 50', 'answers mention LiveCase'],
	['Google AI Overview', '16 of 50', 'answers mention LiveCase'],
] as const
const topPosts = [
	['A Simple Technique To Deter Cheating With AI', '263 clicks · 17k impressions · average position 7.9'],
	['5 AI Education Tools Transforming Higher Education', '79 clicks · average position 6.2'],
	['7 Best Business Simulation Platforms in 2026', '12.9k impressions'],
] as const

export default async function LiveCasePage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<CaseStudyPage
			locale={locale}
			heading="A blog that gets found, in four languages."
			body="LiveCase moved its blog onto our Growth Engine. Posts are written, translated, indexed, monitored and improved on a loop, and Google clicks to the blog have more than doubled."
			facts={[
				['Customer', 'LiveCase'],
				['Website', <ExternalLink key="site" href="https://www.livecase.com/" className={INLINE_LINK.dark}>livecase.com</ExternalLink>],
				['Business', 'AI business simulations and case studies for higher-education and MBA educators'],
				['Scope', 'Blog content · Translations (ES, FR, PT) · Indexing · Monitoring · Continuous improvement'],
			]}
			image={{
				src: '/use-cases/livecase/website-home.webp',
				alt: 'LiveCase homepage with the headline Where theory meets practice and a preview of an AI simulation with graded feedback',
				width: 1600,
				height: 1000,
				caption: 'The LiveCase homepage: AI business simulations for educators.',
			}}
			results={[
				{
					figure: CASE_STUDIES.liveCase.figure,
					label: 'Blog clicks from Google',
					note: '5.0 → 11.4 a day, comparing the 90 days before and after August 7, 2026.',
				},
				{ figure: '5×', label: 'Visits from AI assistants', note: '8 → 43 over the same two windows.' },
				{ figure: '38%', label: 'Mentioned by AI assistants', note: 'LiveCase appeared in 74 of 195 answers we checked.' },
			]}
			resultsNote={<a href="#measured" className={INLINE_LINK.light}>How we measured</a>}
			sections={[
				['The starting point', 'starting-point'],
				['The Growth Engine', 'engine'],
				['Four languages', 'languages'],
				['Results', 'results'],
			]}
		>
			<Testimonial
				quote="“The work is incredible. Everything is optimized, monitored, improved. Content generation is spot on for our business, and the numbers speak for themselves.”"
				name="Antoine Duvauchelle"
				detail="LiveCase"
			/>

			<StorySection id="starting-point" heading="A product educators love. A blog that had to earn its place." side={null}>
				<p className={LEAD}>LiveCase turns case studies into AI-powered business simulations for higher-education and MBA educators. Its audience researches everything: how to deter cheating with AI, which simulation platforms to compare, what AI tools belong in a classroom. A blog that answers those questions in the right language is one of the most direct ways to reach them.</p>
				<p className={`${LEAD} mt-5`}>On July 20, 2026, LiveCase moved its blog onto the Growth Engine. On September 29, 2026, the Growth Engine became the blog’s only source. 749 posts have been published across languages so far.</p>
			</StorySection>

			<StorySection
				id="engine"
				slate
				heading="One loop that keeps the blog moving without anyone chasing it."
				side={
					<div className="mt-10">
						<Screenshot
							src="/use-cases/livecase/blog-index.webp"
							alt="LiveCase blog index showing recent posts such as 5 Examples of Decision-Based Simulations for Business Education and How to not get caught cheating with chatgpt"
							width={1600}
							height={1000}
							label="View the LiveCase blog screenshot full size (opens in a new tab)"
							sizes="(min-width: 850px) 41vw, 100vw"
							hint="View full-size screenshot"
						>
							The LiveCase blog today. Captured November 6, 2026.{' '}
							<ExternalLink href="https://www.livecase.com/blog">Visit the blog</ExternalLink>
						</Screenshot>
					</div>
				}
			>
				<StoryList numbered items={engine} />
			</StorySection>

			<StorySection
				id="languages"
				heading="Translations that outperform the originals."
				side={
					<ul className="mt-6 flex flex-wrap gap-2">
						{languages.map((language) => (
							<li key={language} className="rounded-[3px] bg-base-200 px-4 py-1.5">{language}</li>
						))}
					</ul>
				}
			>
				<p className={LEAD}>The Spanish and French posts published in late July rank around position 6 to 7 in Google, with click rates of 1.8% to 4.3%. That puts them above most of the English posts. The translations are earning their keep.</p>
				<h3 className={`${STORY_H3} mt-10`}>Some of the posts doing the work</h3>
				<ul className="mt-5">
					{topPosts.map(([name, note]) => (
						<li key={name} className="border-t border-base-content/40 py-4">
							<p className={STORY_H4}>{name}</p>
							<p className="mt-1">{note}</p>
						</li>
					))}
				</ul>
			</StorySection>

			<StorySection id="results" slate heading="More of the right people finding the blog.">
				<p className={`${TEXT} mt-5`}>Per-day averages, comparing the 90 days before August 7, 2026 with the 90 days after.</p>
				<BeforeAfterTable rows={results} />
				<h3 className={`${STORY_H3} mt-14`}>Mentioned in 38% of the answers we checked.</h3>
				<p className={`${TEXT} mt-3`}>We asked AI assistants 195 questions that educators might ask and counted the answers that mention LiveCase.</p>
				<StatRow stats={aiChecks} />
				<MoreDetail id="measured" summary="How we measured">
					<p>All figures are per-day averages comparing May 9 to August 6, 2026 with August 7 to November 4, 2026. Blog clicks, impressions, click rate, indexed pages and top-post figures come from Google Search Console; unpaid search visits and visits from AI assistants come from Google Analytics 4. Visits are filtered to unpaid search and AI assistants only; we leave out total site visits because suspected bot traffic inflates them. These figures measure visibility and traffic, not leads or revenue. AI visibility is the share of 195 answers from Perplexity, ChatGPT, Google AI Mode and Google AI Overview that mention LiveCase. This is a before-and-after comparison, not a controlled test.</p>
				</MoreDetail>
			</StorySection>
		</CaseStudyPage>
	)
}
