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
	Testimonial,
} from '@/components/case-study/story'
import { LEAD, TEXT_LINK } from '@/components/site/blocks'
import { CASE_STUDIES } from '@/data/case-studies'
import { canonicalMetadata } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
	const { locale } = await params
	return canonicalMetadata('/use-cases/my-little-paris', locale, {
		title: 'My Little Paris: a website built for growth',
		description:
			'A website rebuild, content tools and ongoing SEO for My Little Paris: about 2.7× Google search impressions and 14% more search clicks.',
		type: 'article',
	})
}

const rebuild = [
	['Clarify the experience', 'Rebuilt the site from the ground up, with messaging and information organized around the café, play space, and birthday parties.'],
	['Make the next step easy to find', 'Gave reservations and party inquiries clear calls to action, alongside the information families need to make a decision.'],
	['Connect content and SEO', 'Connected the website to our content tools so content and SEO could be managed beyond the initial launch.'],
] as const
const homepages = [
	{
		label: 'Before',
		platform: 'The Squarespace website',
		image: 'website-before.webp',
		url: 'https://my-little-paris.squarespace.com/',
		alt: 'Old My Little Paris homepage with a long introduction over a superhero photo, a reservation button, and an upcoming event below',
		caption: 'A broad introduction, followed by events and promotions. The café and play experience takes more scrolling to explore.',
	},
	{
		label: 'After',
		platform: 'The rebuilt website',
		image: 'website-after.webp',
		url: 'https://www.my-little-paris.com/',
		alt: 'Rebuilt My Little Paris homepage with the headline Kids play freely. Parents dine peacefully., café and playground photos, and separate reservation and birthday party buttons',
		caption: 'A focused promise, photos of the actual experience, and distinct paths to reserve a session or plan a birthday party.',
	},
]
const improvements = [
	['Understand it faster', 'A short headline explains the benefit for both children and parents.'],
	['Picture the visit', 'Café and playground photography shows what families can expect.'],
	['Choose the next step', 'Reservations and birthday parties each have a clear call to action.'],
]
const seoLoop = [
	['Monitor searches', 'Track keyword opportunities relevant to the business and the families it serves.'],
	['Create targeted content', 'Publish articles around practical needs, from rainy-day activities to first-birthday party planning.'],
	['Review the response', 'Use search performance to see which topics are earning visibility and bringing people to the website.'],
] as const
const articles = [
	{ title: 'Indoor play spots for toddlers in San Gabriel & Alhambra', clicks: 12 },
	{ title: 'Rainy-day toddler activities in the San Gabriel Valley', clicks: 7 },
	{ title: 'A guide to My Little Paris in San Gabriel', clicks: 6 },
	{ title: 'First-birthday party venues in the San Gabriel Valley', clicks: 4 },
]
const searchResults = [
	['Search clicks', '518', '592'],
	['Search impressions', '~7,980', '~21,700'],
	['Average position', '9.5', '7.5'],
	['Click-through rate', '6.5%', '2.7%'],
] as const
const pageResults = [
	['Birthday parties', '12 → 24', '+100% search clicks'],
	['Reservations', '15 → 19', '+27% search clicks'],
	['Café menu', '25 → 31', '+24% search clicks'],
	['Play space', '8 → 12', '+50% search clicks'],
] as const
const snapshots = [
	{
		src: 'squarespace-visits-july.png',
		width: 1547,
		height: 587,
		title: 'Website traffic in Squarespace',
		caption: '4,134 visits · July 2–31, 2026. Visits were already up 34% against the previous period.',
		alt: 'Original Squarespace daily visits chart showing 4,134 visits for July 2 through July 31, 2026',
	},
	{
		src: 'squarespace-keywords-july.png',
		width: 1540,
		height: 653,
		title: 'Google keywords in Squarespace',
		caption: '467 keyword clicks in the supplied view. Its reporting scope differs from the Search Console domain totals.',
		alt: 'Original Squarespace keyword clicks chart showing 467 clicks for July 2 through July 31, 2026',
	},
]

export default async function MyLittleParisPage({ params }: { params: Promise<{ locale: string }> }) {
	const { locale } = await params
	return (
		<CaseStudyPage
			locale={locale}
			heading="A local favorite. More ways to be found."
			body="We rebuilt My Little Paris’s Squarespace website around the needs of local families, connected it to our content and search tools, and put an ongoing search and content strategy to work."
			facts={[
				['Customer', 'My Little Paris'],
				['Location', 'San Gabriel, California'],
				['Business', 'Family café & indoor play'],
				['Scope', 'Website · SEO & content'],
			]}
			action={<ExternalLink href="https://www.my-little-paris.com/" className={TEXT_LINK.dark}>Visit My Little Paris</ExternalLink>}
			image={{
				src: '/use-cases/my-little-paris/cafe-play.webp',
				alt: 'Parents dining beside the indoor play area at My Little Paris',
				width: 1200,
				height: 1600,
				caption: 'A place for children to play and parents to enjoy the café.',
			}}
			results={[
				{
					figure: CASE_STUDIES.myLittleParis.figure,
					label: 'Google search impressions',
					note: '~7,980 → ~21,700 appearances in search',
				},
				{ figure: '+14%', label: 'Google search clicks', note: '518 → 592 clicks to the website' },
				{
					figure: '+692%',
					label: 'Reported active users',
					note: (
						<>
							2.6K active users in the September 1 email{' '}
							<a href="#email-report" className={`${INLINE_LINK.light} mt-2 block w-fit`}>Email comparison dates unverified</a>
						</>
					),
				},
			]}
			resultsNote={
				<>
					Search metrics: July 1–19 vs. August 19–September 6, 2026, two 19-day periods. Active-user growth comes from a separate customer-supplied email.{' '}
					<a href="#evidence" className={INLINE_LINK.light}>See the full comparison</a>
				</>
			}
			sections={[
				['The starting point', 'starting-point'],
				['The rebuild', 'rebuild'],
				['Before & after', 'before-after'],
				['The SEO loop', 'seo-loop'],
				['Results & evidence', 'evidence'],
			]}
		>
			<Testimonial
				quote="“Amazing working with the Recursive Solutions team. Above and beyond, really. They captured the essence of who we are and made it so much easier for the right families to find us online. Such a transformative experience.”"
				name="My Little Paris"
				image={{
					src: '/use-cases/my-little-paris/customer-photo.webp',
					alt: 'A family posing together in front of pastel balloons and Easter decorations',
					width: 1080,
					height: 1443,
				}}
			/>

			<StorySection id="starting-point" heading="The experience was there. The website needed to catch up." side={null}>
				<p className={LEAD}>My Little Paris combines a café, indoor play, and children’s parties. The website had to help families understand those different experiences and find the right next step.</p>
				<p className={`${LEAD} mt-5`}>The brief was to move beyond the existing Squarespace site: make the offer clearer, design around conversion, and give the business a foundation for ongoing search visibility.</p>
				<Panel className="mt-8">
					<h3 className={STORY_H4}>Three questions the site needed to answer</h3>
					<ul className="mt-3 space-y-2">
						<li>What can my family do here?</li>
						<li>What do I need to know before visiting?</li>
						<li>How do I reserve a session or plan a party?</li>
					</ul>
				</Panel>
			</StorySection>

			<StorySection
				id="rebuild"
				slate
				heading="A clearer path from “looks lovely” to “let’s go.”"
				side={null}
			>
				<StoryList items={rebuild} />
				<Panel onSlate className="mt-6">
					<h3 className={STORY_H3}>One website. An ongoing operation.</h3>
					<p className={`${TEXT} mt-4`}>The rebuild established the customer experience. Our team provided the content foundation. The SEO loop added a continuing process for finding topics and publishing useful answers.</p>
				</Panel>
			</StorySection>

			<StorySection id="before-after" heading="Same personality. A clearer first impression.">
				<p className={`${LEAD} mt-5`}>The new homepage brings the experience, the practical details, and the next step together, so families can quickly picture their visit.</p>
				<div className={`${SIDE_BY_SIDE} mt-10`}>
					{homepages.map((shot) => (
						<div key={shot.label} className="min-w-0">
							<div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4">
								<h3 className={STORY_H3}>{shot.label}</h3>
								<span>{shot.platform}</span>
							</div>
							<Screenshot
								src={`/use-cases/my-little-paris/${shot.image}`}
								alt={shot.alt}
								width={1400}
								height={950}
								label={`View ${shot.label.toLowerCase()} homepage screenshot full size (opens in a new tab)`}
								sizes="(min-width: 850px) 43vw, 100vw"
								hint="View full-size screenshot"
							>
								{shot.caption}{' '}
								<ExternalLink href={shot.url} className={`${INLINE_LINK.light} mt-2 block w-fit`}>
									Visit the {shot.label.toLowerCase()} website
								</ExternalLink>
							</Screenshot>
						</div>
					))}
				</div>
				<div className="mt-12 grid gap-6 border-t border-base-content/40 pt-6 min-[850px]:grid-cols-3">
					{improvements.map(([title, body]) => (
						<div key={title}>
							<h3 className={STORY_H4}>{title}</h3>
							<p className="mt-2">{body}</p>
						</div>
					))}
				</div>
				<p className={`${NOTE} mt-8`}>Homepage captures from the old Squarespace site and current website, September 9, 2026. The old site is shown as it remains available today.</p>
			</StorySection>

			<StorySection
				id="seo-loop"
				heading="Show up for what families are searching."
				side={
					<>
						<p className={`${LEAD} mt-5`}>Alongside the rebuild, we put an ongoing keyword-monitoring and content process in place.</p>
						<SideFigure figure="~300" label="keywords monitored for the business" note="Campaign scope; separate from Search Console’s query count." />
					</>
				}
			>
				<StoryList numbered items={seoLoop} />
				<h3 className={`${STORY_H3} mt-6`}>New routes into the website</h3>
				<p className={`${TEXT} mt-3`}>Four observed blog pages brought 29 search clicks in the recent period, compared with zero in the baseline. That is a subtotal of those pages, not the entire blog.</p>
				<MoreDetail summary="See the four article topics">
					<ul className="space-y-4">
						{articles.map((item) => (
							<li key={item.title} className="flex justify-between gap-6">
								<span>{item.title}</span>
								<span className="shrink-0 font-bold">{item.clicks} clicks</span>
							</li>
						))}
					</ul>
				</MoreDetail>
			</StorySection>

			<StorySection
				id="email-report"
				heading="A much bigger online audience."
				side={
					<>
						<p className={`${LEAD} mt-5`}>The September 1 email shared by My Little Paris reported around 2,600 active users, up 692.17%, and around 2,600 new users, up 675%. These are the figures shown in the original snapshot alongside.</p>
						<h3 className={`${STORY_H3} mt-10`}>Search visibility grew, too.</h3>
						<p className={`${TEXT} mt-3`}>
							Separately, our verified Search Console comparison shows <strong>2.7× the search impressions</strong> and <strong>14% more search clicks</strong> across two matching 19-day periods.
						</p>
						<a href="#evidence" className={`${TEXT_LINK.light} mt-3`}>Explore the search results</a>
						<MoreDetail summary="About the email figures">
							<p>The screenshot shows +692.17% active users, +675% new users, and +700.23% events. Headline percentages are rounded. It also shows average engagement time of 51 seconds, down 5.77%.</p>
							<p>The email’s date ranges, property, channel filters, and tracking continuity are not visible or independently verified. These reported increases should not be read as a confirmed before-and-after effect of the rebuild. Users, events, and Google search clicks are different measures.</p>
						</MoreDetail>
					</>
				}
			>
				<div className="mx-auto max-w-80">
					<Screenshot
						src="/use-cases/my-little-paris/september-email-report.jpg"
						alt="Customer-supplied September 1 email showing 2.6K active users up 692.17%, 2.6K new users up 675%, and 17.7K events up 700.23%"
						width={945}
						height={2048}
						label="View the original September 1 email report (new tab)"
						sizes="320px"
					>
						Original customer-supplied email screenshot. Select to view full size.
					</Screenshot>
				</div>
			</StorySection>

			<StorySection id="evidence" slate heading="More visibility. A measurable lift in clicks.">
				<p className={`${LEAD} mt-5`}>The largest change was how often the site appeared in Google. Search clicks also rose, including clicks to pages where families plan a visit or party.</p>
				<ComparedDates
					before={['Before launch · 19 days', 'July 1–19, 2026']}
					after={['After launch · 19 days', 'August 19–September 6, 2026']}
				/>
				<BeforeAfterTable caption="Google Web search · whole domain" rows={searchResults} />
				<p className={`${NOTE} mt-5`}>
					<strong>The full picture:</strong> click-through rate fell from 6.5% to 2.7%. The site appeared in search much more often, but clicks grew more slowly. The reason for that change needs further analysis.
				</p>
				<h3 className={`${STORY_H3} mt-14`}>Early traction. Built to grow over time.</h3>
				<p className={`${TEXT} mt-3`}>These figures capture Google search clicks to four specific pages over just 19 days. They are one part of the customer journey, rather than the website’s total audience or the number of families booking a visit.</p>
				<StatRow stats={pageResults} />
				<Panel onSlate className="mt-10">
					<h4 className={STORY_H3}>The opportunity builds beyond this snapshot.</h4>
					<p className={`${TEXT} mt-4`}>Each useful article adds another way for a family to discover My Little Paris. As the content library grows and existing pages keep attracting searches, those opportunities can build on one another over the following months.</p>
					<p className={`${TEXT} mt-4`}>The goal is to turn that growing reach into more party inquiries, reservations, and returning families. That is why the work continues after launch: useful content to bring people in, clearer information to help them decide, and an easy next step when they are ready.</p>
					<p className={`${NOTE} mt-4`}>This describes the growth opportunity, not a forecast. Booking and customer growth need to be measured separately.</p>
				</Panel>
				<MoreDetail summary="How we measured this">
					<p>Source: Google Search Console, my-little-paris.com domain property, Web search, read September 9, 2026. Headline totals have no page, query, country, or device filters. Impressions and average metrics use the rounded values shown in the report.</p>
					<p>The website launched around July 20, 2026. Both comparison windows contain 19 days and the same weekday mix. Search position is an average across searches, rather than a ranking for one specific keyword.</p>
					<p>These results measure search visibility and clicks. They do not establish booking or revenue growth, or isolate the effects of the rebuild from content, seasonality, and other changes. The approximately 300 monitored keywords describe the campaign scope.</p>
				</MoreDetail>
				<h3 className={`${STORY_H3} mt-14`}>The original analytics snapshots</h3>
				<p className={`${TEXT} mt-3`}>The supplied Squarespace screenshots document July 2–31, 2026. That period overlaps launch, so these provide historical context; the before-and-after figures above come from Search Console.</p>
				<div className={`${SIDE_BY_SIDE} mt-8`}>
					{snapshots.map((shot) => (
						<Screenshot
							key={shot.src}
							src={`/use-cases/my-little-paris/${shot.src}`}
							alt={shot.alt}
							width={shot.width}
							height={shot.height}
							label={`Open full-size screenshot: ${shot.title} (new tab)`}
							sizes="(min-width: 850px) 43vw, 100vw"
							hint="Select image to view full size"
						>
							<strong className="block text-base text-base-content">{shot.title}</strong> {shot.caption}
						</Screenshot>
					))}
				</div>
			</StorySection>
		</CaseStudyPage>
	)
}
