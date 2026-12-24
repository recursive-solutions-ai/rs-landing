import type { Metadata } from 'next'
import { CaseStudyPage } from '@/components/case-study/CaseStudyPage'
import {
	BeforeAfterTable,
	ExternalLink,
	INLINE_LINK,
	MoreDetail,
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
	Testimonial,
} from '@/components/case-study/story'
import { LEAD } from '@/components/site/blocks'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/roadmap-tax', locale, {
		title: 'Roadmap Tax: everyone on the same information',
		description:
			'Roadmap Tax brought its client information into one place: 85% less in unpaid invoices, and new clients go from booked to signed and paid the same day.',
		type: 'article',
	})
}

const rebuild = [
	['Six service pages', 'Tax strategy · S-Corp elections · Cost segregation · Retirement planning · Tax prep · Year-round planning'],
	['One clear next step', 'Every page leads to a paid Tax Strategy Consultation.'],
	['A blog about the actual work', 'A blog rebuilt around what Roadmap actually does.'],
] as const
const contentLoop = [
	['Publish three days a week', 'A new article three days a week on real questions: RSUs, moving out of California, cost segregation, S-Corp timing. That’s 116 tax strategy articles as of September 22, 2026.'],
	['Reuse every article', 'Each week’s newest article becomes a Google Business Profile post, and the same content feeds LinkedIn.'],
	['Ask for the review', 'Clients get an automatic review request. That’s what took the profile from 2 reviews to 10.'],
] as const
const results = [
	['Google reviews', '2 (2018–2019)', '10 (8 new, Jul–Aug 2026)'],
	['Average rating', '5.0', '5.0'],
	['New reviews with an owner reply', 'n/a', '8 of 8'],
	['Blog', 'Occasional generic news posts', '116 tax strategy articles as of September 22, 2026'],
	['Automated steps per month', '0', '650+'],
] as const
const searchStats = [
	['Search impressions', '478 → 1,747', '3.7×'],
	['Search clicks', '26 → 75', '2.9×'],
	['Average position', '39.1 → 32.7', '6.4 places higher'],
	['Queries in the top 10', '88', '34 of them in the top 3'],
] as const

export default async function RoadmapTaxPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<CaseStudyPage
			locale={locale}
			heading="Everyone working from the same information."
			body="Roadmap’s client information was spread across several systems. We brought it into one place, then automated the steps from booking to agreement to payment."
			facts={[
				['Customer', 'Roadmap Tax Services'],
				['Location', 'San Diego, California'],
				['Business', 'Tax strategy firm for high earners and business owners'],
				['Scope', 'Website rebuild · Content engine · Client pipeline automation · Operations reporting'],
			]}
			results={[
				{
					figure: CASE_STUDIES.roadmapTax.figure,
					label: CASE_STUDIES.roadmapTax.label,
					note: 'After automatic reminders, alerts and regular reports.',
				},
				{ figure: 'Same day', label: 'from booked to signed and paid', note: 'For new clients.' },
				{
					figure: '650+',
					label: 'automated steps every month',
					note: 'Notes logged, workflows moved forward and follow-ups sent.',
				},
			]}
			resultsNote={<a href="#measured" className={INLINE_LINK.light}>How we measured</a>}
			sections={[
				['Client information', 'client-information'],
				['Billing', 'billing'],
				['Reports', 'reports'],
				['The rebuild', 'rebuild'],
				['The content loop', 'content-loop'],
				['Results', 'results'],
			]}
		>
			<Testimonial quote="“A fire and forget service.”" name="Jesse Lipscomb" detail="CEO, Roadmap Tax Services" />

			<StorySection id="client-information" heading="One place for client information." side={null}>
				<p className={LEAD}>Client details from several systems now come together in the firm’s client database. The team sees the same history, so answers that took hours now take minutes. The work is more accurate, and people coordinate without waiting on each other.</p>
				<Panel className="mt-8">
					<h3 className={STORY_H4}>Full disclosure</h3>
					<p className="mt-2">I’m Roadmap’s COO. We built this for our own firm first, and we still run it every day.</p>
				</Panel>
			</StorySection>

			<StorySection id="billing" heading="Billing that follows up on its own." side={null}>
				<p className={LEAD}>Every payment is logged and closes its step. Failed payments get checked again two days later. Unpaid invoices and unsigned agreements get a reminder every 48 hours, and a person is flagged at 14 days.</p>
			</StorySection>

			<StorySection id="reports" heading="Reports that build themselves." side={null}>
				<p className={LEAD}>The team gets a daily snapshot, a weekly operations report and a monthly dashboard.</p>
			</StorySection>

			<StorySection id="advanced-work" heading="More time on the work that matters." side={null}>
				<p className={LEAD}>More of the team’s time now goes to implementations and advanced tax strategy.</p>
			</StorySection>

			<StorySection id="team-ai" heading="A team that uses AI well." side={null}>
				<p className={LEAD}>More than half the team now uses AI in its work.</p>
			</StorySection>

			<StorySection id="rebuild" slate heading="From “good reputation” to “easy to find and easy to book.”">
				<div className={`${SIDE_BY_SIDE} mt-10`}>
					<div className="min-w-0">
						<StoryList items={rebuild} />
						<Panel onSlate className="mt-6">
							<p className={STORY_H3}>One website. An ongoing operation.</p>
						</Panel>
					</div>
					<Screenshot
						src="/use-cases/roadmap-tax/website-after.webp"
						alt="Rebuilt Roadmap Tax homepage with the headline Keep more of what you earn. Every year., a Book your strategy call button, and a tax savings estimator"
						width={1400}
						height={950}
						label="View the rebuilt Roadmap Tax homepage screenshot full size (opens in a new tab)"
						sizes="(min-width: 850px) 43vw, 100vw"
						hint="View full-size screenshot"
					>
						The rebuilt homepage: a clear promise for high earners, a savings estimator, and one next step, a strategy call. Captured September 22, 2026.{' '}
						<ExternalLink href="https://www.roadmaptax.com/">Visit Roadmap Tax</ExternalLink>
					</Screenshot>
				</div>
			</StorySection>

			<StorySection
				id="content-loop"
				heading="Show up where high earners are looking."
				side={<SideFigure figure="116" label="tax strategy articles" note="As of September 22, 2026." />}
			>
				<StoryList numbered items={contentLoop} />
			</StorySection>

			<StorySection id="results" slate heading="A reputation that finally shows up online.">
				<BeforeAfterTable rows={results} />
				<h3 className={`${STORY_H3} mt-14`}>The content is starting to get found.</h3>
				<p className={`${TEXT} mt-3`}>Google Search Console for roadmaptax.com, 90 days to September 19, 2026, compared with the 90 days before. Early numbers from a small base, but moving the right way.</p>
				<StatRow stats={searchStats} />
				<MoreDetail id="measured" summary="How we measured">
					<p>Unpaid invoices compare the outstanding balance before the reminder system with December 2026. The drop includes invoices that were collected, written off or voided. Same day is the typical time for new clients, as reported by the firm. Automated steps are August 2026 task counts from the firm’s Zapier account. Review counts and search figures were checked September 22, 2026.</p>
				</MoreDetail>
			</StorySection>
		</CaseStudyPage>
	)
}
