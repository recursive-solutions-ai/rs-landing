import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { ClosingSection } from "@/components/site/ClosingSection"
import { ResultFigure } from "@/components/site/ResultFigure"
import { CARD, CARD_GRID, CtaButton, EM, H2, H3, H3_SMALL, LEAD, PageFrame, SECTION, SHELL, SPLIT, TEXT_LINK } from "@/components/site/blocks"
import { CASE_STUDIES } from "@/data/case-studies"
import { TEAM } from "@/data/team"
import { localizedPath } from "@/lib/i18n-utils"
import { DayExampleSwitcher } from "./DayExampleSwitcher"
import craftsman from "./images/craftsman-workbench.jpg"
import meeting from "./images/office-meeting.jpg"
import plans from "./images/architect-plans.jpg"
import florist from "./images/florist-shop.jpg"

// 2027 homepage, worded as section 4 of the December 23 brief. Server-rendered,
// no motion: hover and focus states only.

const SERVICES: ReadonlyArray<{ title: string; body: string; link: string; href: string; image: StaticImageData; alt: string }> = [
	{
		title: "Launch",
		body: "Define your services, build a website that reflects your business and choose the right software. You\u2019ll have a clear path to your first client.",
		link: "Explore Launch",
		href: "/services/launch",
		image: florist,
		alt: "A florist wrapping a bouquet at the counter of her flower shop",
	},
	{
		title: "Grow",
		body: "We handle the blog, social content, keyword research and analytics, so people can find you and you can see what\u2019s working.",
		link: "Explore Grow",
		href: "/services/grow",
		image: meeting,
		alt: "A business owner listening across a desk during a client meeting",
	},
	{
		title: "Operate",
		body: "We set up onboarding, scheduling, billing and reporting, and connect your software so everyone works from the same information.",
		link: "Explore Operate",
		href: "/services/operate",
		image: plans,
		alt: "Hands drafting a floor plan with a ruler on a desk covered in building drawings",
	},
]

const RESULTS = [
	{
		study: CASE_STUDIES.myLittleParis,
		body: "A family caf\u00e9, after we rebuilt its website.",
		link: "See the caf\u00e9 project",
	},
	{
		study: CASE_STUDIES.liveCase,
		body: "An education platform, after moving its blog to us.",
		link: "See the blog project",
	},
	{
		study: CASE_STUDIES.roadmapTax,
		body: "A tax strategy firm. New clients now go from booked to signed and paid the same day.",
		link: "See the Roadmap project",
	},
] as const

// Each day has four timed steps; an AI step always leaves the decision to a person.
// The first example is the one open on arrival.
const DAY_EXAMPLES: ReadonlyArray<{
	label: string
	steps: ReadonlyArray<readonly [time: string, title: string, body: string]>
}> = [
	{
		label: "Professional services",
		steps: [
			["8 AM", "Receive a referral", "Acknowledge the introduction and log the service requested."],
			["11 AM", "Route the inquiry", "Send it to the right consultant or their backup."],
			["2 PM", "Prepare the meeting", "AI groups the prospect\u2019s questions into a draft agenda for the consultant."],
			["5 PM", "Review open conversations", "Flag introductions still waiting for a personal reply."],
		],
	},
	{
		label: "Contractors and trades",
		steps: [
			["8 AM", "Capture a quote request", "Record the job type and service area while you\u2019re on site."],
			["11 AM", "Prepare the follow-up", "AI drafts a reminder for the estimator to review against the agreed date."],
			["2 PM", "Catch the exceptions", "Route a scope change to the estimator and pause reminders."],
			["5 PM", "Close the day", "Send a list of quotes waiting on a decision."],
		],
	},
	{
		label: "Entrepreneurs and startups",
		steps: [
			["8 AM", "Confirm a booking", "Send a new client the time, the place and what to bring."],
			["11 AM", "Send the agreement", "AI fills in the name and services. You check it before it goes out."],
			["2 PM", "Collect the first payment", "Send the invoice as soon as the agreement is signed."],
			["5 PM", "See what\u2019s next", "Get a short list of every client and their next step."],
		],
	},
]

const WAYS_TO_WORK = [
	{
		title: "By project",
		body: "One defined job with a clear finish. We agree on scope and price before we start.",
	},
	{
		title: "Ongoing",
		body: "We stay on to maintain what we built, improve it and help where you need us.",
	},
] as const

function Hero({ locale }: { locale: string }) {
	return (
		<section aria-labelledby="home-hero-h" className="relative isolate overflow-hidden bg-neutral text-neutral-content">
			{/* Below 850px the photo sits above the copy on plain navy; from 850px it fills the right
			    side behind a navy gradient that keeps the copy column solid. Contrast measured per crop. */}
			<div className="relative h-[clamp(205px,60vw,380px)] min-[850px]:absolute min-[850px]:inset-y-0 min-[850px]:left-[36%] min-[850px]:right-0 min-[850px]:-z-20 min-[850px]:h-auto">
				<Image
					src={craftsman}
					alt="A craftsman sanding a board at his workbench in a dim workshop"
					fill
					preload
					sizes="(min-width: 850px) 64vw, 100vw"
					className="object-cover object-[50%_53%] min-[850px]:object-[44%_50%]"
				/>
			</div>
			<div
				aria-hidden="true"
				className="absolute inset-0 -z-10 hidden min-[850px]:block"
				style={{
					background:
						"linear-gradient(90deg, var(--color-neutral) 36%, color-mix(in srgb, var(--color-neutral) 88%, transparent) 44%, color-mix(in srgb, var(--color-neutral) 67%, transparent) 55%, color-mix(in srgb, var(--color-neutral) 9%, transparent) 70%), linear-gradient(0deg, color-mix(in srgb, var(--color-neutral) 95%, transparent), transparent 30%)",
				}}
			/>
			<div className={`${SHELL} pt-8 pb-14 min-[850px]:py-[clamp(4.375rem,7vw,7.375rem)]`}>
				<div className="min-[850px]:max-w-[48vw]">
					<h1
						id="home-hero-h"
						className="my-6 text-[clamp(2.6rem,11.5vw,4.625rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance min-[850px]:text-[clamp(3.875rem,7.25vw,7.25rem)]"
					>
						Your business.
						<br /> <em className={`${EM} text-secondary`}>Our team.</em>
					</h1>
					<p className="max-w-[44ch] text-xl font-bold leading-snug md:text-2xl">
						Behind-the-scenes work is time-consuming and costly. Outsource it.
					</p>
					<p className="mt-4 max-w-[48ch] text-lg min-[850px]:max-w-[min(42vw,47ch)]">
						We help owners launch, grow and set up the systems that keep work moving.
					</p>
					<div className="mt-8">
						<CtaButton locale={locale} surface="dark" />
					</div>
				</div>
			</div>
		</section>
	)
}

function Services({ locale }: { locale: string }) {
	return (
		<section id="services" aria-labelledby="home-services-h" className={SECTION}>
			<h2 id="home-services-h" className={`${H2} mb-9`}>
				What do you need <em className={EM}>right now?</em>
			</h2>
			<div className={CARD_GRID}>
				{SERVICES.map((service) => (
					<article key={service.title} className={CARD}>
						<div className="relative mb-5 h-60 overflow-hidden bg-neutral min-[850px]:h-[clamp(170px,16vw,275px)]">
							<Image
								src={service.image}
								alt={service.alt}
								fill
								sizes="(min-width: 850px) 30vw, 100vw"
								className="object-cover"
							/>
						</div>
						<h3 className={H3}>{service.title}</h3>
						<p className="my-4">{service.body}</p>
						<Link href={localizedPath(service.href, locale)} className={`${TEXT_LINK.light} mt-auto self-start`}>
							{service.link}
						</Link>
					</article>
				))}
			</div>
		</section>
	)
}

function Results({ locale }: { locale: string }) {
	return (
		<section id="work" aria-labelledby="home-work-h" className={SECTION}>
			<h2 id="home-work-h" className={`${H2} mb-9`}>
				What changed <em className={EM}>for our clients</em>
			</h2>
			<div className={CARD_GRID}>
				{RESULTS.map(({ study, body, link }) => (
					<article key={study.href} className={CARD}>
						<ResultFigure study={study} />
						<p className="mb-4">{body}</p>
						<Link href={localizedPath(study.href, locale)} className={`${TEXT_LINK.light} mt-auto self-start`}>
							{link}
						</Link>
					</article>
				))}
			</div>
		</section>
	)
}

function DayWithOurTeam() {
	const examples = DAY_EXAMPLES.map((example) => ({
		label: example.label,
		panel: (
			<article>
				<h3 className={`${H3_SMALL} mb-4`}>{example.label}</h3>
				<ol>
					{example.steps.map(([time, title, body]) => (
						<li key={title} className="grid grid-cols-[85px_1fr] gap-1.5 border-t border-neutral-content/40 py-5">
							<span className="text-sm font-bold text-secondary">{time}</span>
							<span className="min-w-0 text-neutral-content/85">
								<strong className="mb-1 block text-[19px] text-neutral-content">{title}</strong>
								{body}
							</span>
						</li>
					))}
				</ol>
			</article>
		),
	}))
	return (
		<section id="day" aria-labelledby="home-day-h" className="bg-neutral text-neutral-content">
			<div className={`${SECTION} ${SPLIT}`}>
				<DayExampleSwitcher
					examples={examples}
					buttonClassName="inline-flex min-h-11 items-center rounded-full border border-neutral-content/60 px-[18px] text-sm font-bold not-aria-pressed:hover:border-secondary not-aria-pressed:hover:text-secondary aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-content focus-ring-dark"
					intro={
						<>
							<h2 id="home-day-h" className={`${H2} mb-9`}>
								Is your business ready <em className={`${EM} text-secondary`}>for what&rsquo;s next?</em>
							</h2>
							<p className="max-w-[48ch]">
								Here&rsquo;s what a day looks like when the routine work is handled and your team can focus on clients.
							</p>
						</>
					}
				/>
			</div>
		</section>
	)
}

function HowWeWork() {
	return (
		<section id="how-we-work" aria-labelledby="home-how-h" className="bg-base-200">
			<div className={SECTION}>
				<h2 id="home-how-h" className={H2}>
					Bring us one <em className={EM}>real problem.</em>
				</h2>
				<p className={`${LEAD} mt-5 mb-9`}>We&rsquo;ll tell you what we&rsquo;d do first.</p>
				<div className="grid gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-[clamp(1.5rem,7vw,6rem)]">
					{WAYS_TO_WORK.map((way) => (
						<div key={way.title} className="min-w-0 border-t border-base-content/40 pt-5">
							<h3 className={H3}>{way.title}</h3>
							<p className="mt-4 max-w-[48ch]">{way.body}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

function Team({ locale }: { locale: string }) {
	return (
		<section id="about" aria-labelledby="home-team-h" className={`${SECTION} ${SPLIT}`}>
			<div className="min-w-0">
				<h2 id="home-team-h" className={`${H2} mb-9`}>
					More capacity. <em className={EM}>Less overhead.</em>
				</h2>
				<ul className="grid max-w-[440px] grid-cols-2 gap-x-6 gap-y-8 text-center">
					{TEAM.map((person) => (
						<li key={person.name} className="flex min-w-0 flex-col items-center">
							{person.photo ? (
								<Image
									src={person.photo}
									alt=""
									width={180}
									height={180}
									sizes="180px"
									className="aspect-square w-full max-w-[180px] rounded-full object-cover"
								/>
							) : (
								<span
									aria-hidden="true"
									className="grid aspect-square w-full max-w-[180px] place-items-center rounded-full bg-primary text-4xl font-bold text-secondary"
								>
									{person.initials}
								</span>
							)}
							<p className="mt-2 font-bold leading-tight">{person.name}</p>
							<p className="text-sm">{person.role}</p>
						</li>
					))}
				</ul>
			</div>
			<div className="min-w-0 min-[850px]:pt-8">
				<p className="mb-4 max-w-[52ch] text-lg">
					You get a team that sets it up with you, without another person to manage. You choose what to hand off. We agree on who does what, and you can see the progress.
				</p>
				<Link href={localizedPath("/about", locale)} className={TEXT_LINK.light}>
					Meet the team
				</Link>
			</div>
		</section>
	)
}

export function HomeSections({ locale }: { locale: string }) {
	return (
		<PageFrame>
			<Hero locale={locale} />
			<Services locale={locale} />
			<Results locale={locale} />
			<DayWithOurTeam />
			<HowWeWork />
			<Team locale={locale} />
			<ClosingSection id="contact" locale={locale} />
		</PageFrame>
	)
}
