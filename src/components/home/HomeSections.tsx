import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { PLACEHOLDER_PATH } from "@/components/chrome/chrome-links"
import { ClosingSection } from "@/components/site/ClosingSection"
import { CARD, CARD_GRID, CtaButton, EM, H2, H3, H3_SMALL, PageFrame, SECTION, SHELL, SPLIT, TEXT_LINK } from "@/components/site/blocks"
import { CASE_STUDIES } from "@/data/case-studies"
import { TEAM } from "@/data/team"
import { localizedPath } from "@/lib/i18n-utils"
import { AiExampleSwitcher } from "./AiExampleSwitcher"
import craftsman from "./images/craftsman-workbench.jpg"
import meeting from "./images/office-meeting.jpg"
import plans from "./images/architect-plans.jpg"
import florist from "./images/florist-shop.jpg"

// 2027 homepage (V5.4 prototype copy, hero per the 2027 spec). Server-rendered,
// no motion: hover and focus states only.

const PILLARS: ReadonlyArray<{ id: string; title: string; body: string; link: string; image: StaticImageData; alt: string }> = [
	{
		id: "grow",
		title: "Grow",
		body: "I want to reach more customers and turn more inquiries into paying work.",
		link: "Explore growth",
		image: meeting,
		alt: "A business owner listening across a desk during a client meeting",
	},
	{
		id: "operate",
		title: "Operate",
		body: "I need help with onboarding, billing and reporting without hiring and managing more staff.",
		link: "Explore operations",
		image: plans,
		alt: "Hands drafting a floor plan with a ruler on a desk covered in building drawings",
	},
	{
		id: "launch",
		title: "Launch",
		body: "I\u2019m starting a business and need a website and a way to book and bill my first client.",
		link: "Explore Launch",
		image: florist,
		alt: "A florist wrapping a bouquet at the counter of her flower shop",
	},
]

const RESULTS = [
	{
		study: CASE_STUDIES.myLittleParis,
		body: "A family caf\u00e9 went from about 7,980 to 21,700 impressions across two 19-day periods.",
		link: "See the caf\u00e9 project",
	},
	{
		study: CASE_STUDIES.liveCase,
		body: "An education platform went from 5.0 to 11.4 clicks per day, comparing two 90-day periods.",
		link: "See the publishing project",
	},
	{
		study: CASE_STUDIES.mantleTax,
		body: "We added machine-readable information about an advisory firm to every page, up from zero.",
		link: "See the site rebuild",
	},
] as const

const OFFERS = [
	{
		title: "Referral review",
		body: "Send your website and the service people ask about. Get three changes to make inquiries easier, a ready-to-use reply and a backup plan for busy days.",
		link: "Request my review",
		href: "/referral-review",
	},
	{
		title: "Two messages for unanswered quotes",
		body: "Tell us what you quote, how long people usually take to decide and who replies. Get two follow-up messages and guidance on when to stop.",
		link: "Get both messages",
		href: "/estimate-follow-up",
	},
] as const

// Prototype copy. Each day has four timed steps; the AI step always leaves the decision to a person.
const AI_EXAMPLES: ReadonlyArray<{
	label: string
	steps: ReadonlyArray<readonly [time: string, title: string, body: string]>
	link: string
	href: string
}> = [
	{
		label: "Contractors & trades",
		steps: [
			["8 AM", "Capture a quote request", "Record the job type and service area while you\u2019re on site."],
			["11 AM", "Prepare the follow-up", "AI drafts a reminder for the estimator to review against the agreed date."],
			["2 PM", "Catch the exceptions", "Route a scope change to the estimator and pause reminders."],
			["5 PM", "Close the day", "Send a list of quotes waiting on a decision."],
		],
		link: "Get two quote follow-ups",
		href: "/estimate-follow-up",
	},
	{
		label: "Professional firms",
		steps: [
			["8 AM", "Receive a referral", "Acknowledge the introduction and log the service requested."],
			["11 AM", "Route the inquiry", "Send it to the right consultant or their backup."],
			["2 PM", "Prepare the meeting", "AI groups the prospect\u2019s questions into a draft agenda for the consultant."],
			["5 PM", "Review open conversations", "Flag introductions still waiting for a personal reply."],
		],
		link: "See the referral review",
		href: "/referral-review",
	},
	{
		label: "Tax firms",
		steps: [
			["8 AM", "Start intake", "Send a new client their secure portal invitation."],
			["11 AM", "Check the file", "Identify outstanding items in the intake checklist."],
			["2 PM", "Coordinate reminders", "Skip completed items and send questions to staff."],
			["5 PM", "Prepare the report", "AI summarizes counts by status. Staff decide which files are ready for review."],
		],
		link: "Explore tax firm intake",
		href: "/industries/tax",
	},
]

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
			<div className={`${SHELL} pt-8 pb-4 min-[850px]:pt-[clamp(4.375rem,7vw,7.375rem)] min-[850px]:pb-[3vw]`}>
				<div className="min-[850px]:max-w-[48vw]">
					<h1
						id="home-hero-h"
						className="my-6 text-[clamp(2.6rem,11.5vw,4.625rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance min-[850px]:text-[clamp(3.875rem,7.25vw,7.25rem)]"
					>
						Your business.
						<br /> <em className={`${EM} text-secondary`}>Our team.</em>
					</h1>
					<p className="max-w-[44ch] text-xl font-bold leading-snug md:text-2xl">
						Management is time-consuming and costly. Outsource it.
					</p>
					<p className="mt-4 max-w-[48ch] text-lg min-[850px]:max-w-[min(42vw,47ch)]">
						Our operators and engineers use AI to help you reach new prospects, follow up on quotes and manage client onboarding.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
						<CtaButton locale={locale} surface="dark" />
						<a href="#services" className={TEXT_LINK.dark}>
							Explore services
						</a>
					</div>
				</div>
				<nav
					aria-label="Ways to work with us"
					className="mt-8 flex flex-wrap justify-between gap-x-2 border-t border-neutral-content/25 py-3 min-[850px]:max-w-[48vw] min-[850px]:justify-start min-[850px]:gap-x-10 min-[850px]:border-0"
				>
					{PILLARS.map((p) => (
						<Link
							key={p.id}
							href={localizedPath(PLACEHOLDER_PATH, locale)}
							className="inline-flex min-h-11 items-center gap-2.5 rounded-sm font-bold before:size-1.5 before:rounded-full before:bg-accent hover:text-secondary min-[850px]:text-base focus-ring-dark"
						>
							{p.title}
						</Link>
					))}
				</nav>
			</div>
		</section>
	)
}

function Pillars({ locale }: { locale: string }) {
	return (
		<section id="services" aria-labelledby="home-services-h" className={SECTION}>
			<h2 id="home-services-h" className={`${H2} mb-9`}>
				What do you need <em className={EM}>right now?</em>
			</h2>
			<div className={CARD_GRID}>
				{PILLARS.map((p) => (
					<article key={p.id} id={p.id} className={CARD}>
						<div className="relative mb-5 h-60 overflow-hidden bg-neutral min-[850px]:h-[clamp(170px,16vw,275px)]">
							<Image
								src={p.image}
								alt={p.alt}
								fill
								sizes="(min-width: 850px) 30vw, 100vw"
								className="object-cover"
							/>
						</div>
						<h3 className={H3}>{p.title}</h3>
						<p className="my-4">{p.body}</p>
						<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={`${TEXT_LINK.light} mt-auto self-start`}>
							{p.link}
						</Link>
					</article>
				))}
			</div>
		</section>
	)
}

function AiExamples({ locale }: { locale: string }) {
	const examples = AI_EXAMPLES.map((example) => ({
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
				<Link href={localizedPath(example.href, locale)} className={`${TEXT_LINK.dark} mt-2`}>
					{example.link}
				</Link>
			</article>
		),
	}))
	return (
		<section id="industries" aria-labelledby="home-ai-h" className="bg-neutral text-neutral-content">
			<div className={`${SECTION} ${SPLIT}`}>
				<AiExampleSwitcher
					examples={examples}
					buttonClassName="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-content/60 px-[18px] text-sm font-bold not-aria-pressed:hover:border-secondary not-aria-pressed:hover:text-secondary aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-content focus-ring-dark"
					intro={
						<>
							<h2 id="home-ai-h" className={`${H2} mb-9`}>
								Are you ready for <em className={`${EM} text-secondary`}>the age of AI?</em>
							</h2>
							<p className="max-w-[48ch]">
								AI can draft replies and summarize open work. We connect the tools, check the results and flag decisions for your team. Choose an example to see how it works.
							</p>
						</>
					}
					after={
						<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={`${TEXT_LINK.dark} mt-6`}>
							Explore AI and automation
						</Link>
					}
				/>
			</div>
		</section>
	)
}

function Results({ locale }: { locale: string }) {
	return (
		<section id="work" aria-labelledby="home-work-h" className={SECTION}>
			<h2 id="home-work-h" className={`${H2} mb-9`}>
				What changed <em className={EM}>after launch?</em>
			</h2>
			<div className={CARD_GRID}>
				{RESULTS.map(({ study, body, link }) => (
					<article key={study.href} className={CARD}>
						{/* Number and label stay together, also on mobile. */}
						<h3 className="my-4 text-[clamp(2.625rem,4.5vw,5.125rem)] font-semibold leading-none tracking-[-0.05em] text-primary">
							{study.figure}
							<span className="mt-3 block text-lg font-bold tracking-normal text-base-content md:text-[19px]">{study.label}</span>
						</h3>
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

function Offers({ locale }: { locale: string }) {
	return (
		<section id="offers" aria-labelledby="home-offers-h" className="bg-base-200">
			<div className={`${SECTION} ${SPLIT}`}>
				<div className="min-w-0">
					<h2 id="home-offers-h" className={H2}>
						Bring us one <em className={EM}>real problem.</em>
					</h2>
					<p className="mt-5 max-w-[48ch]">We&rsquo;ll send something you can put to work yourself. No customer names or records needed.</p>
				</div>
				<div className="grid min-w-0 gap-8">
					{OFFERS.map((o) => (
						<article key={o.href} className="flex flex-col border-t border-base-content/40 pt-5">
							<h3 className={H3_SMALL}>{o.title}</h3>
							<p className="my-4">{o.body}</p>
							<Link href={localizedPath(o.href, locale)} className={`${TEXT_LINK.light} self-start`}>
								{o.link}
							</Link>
						</article>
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
				<ul className="flex flex-wrap gap-x-5 gap-y-6 text-center">
					{TEAM.map((person) => (
						<li key={person.name} className="flex w-[clamp(66px,7vw,118px)] min-w-[84px] flex-col items-center">
							{person.photo ? (
								<Image
									src={person.photo}
									alt=""
									width={118}
									height={118}
									sizes="118px"
									className="aspect-square w-full rounded-full object-cover"
								/>
							) : (
								<span
									aria-hidden="true"
									className="grid aspect-square w-full place-items-center rounded-full bg-primary text-[22px] font-bold text-secondary"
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
				<p className="mb-4">
					Hiring takes time. Managing new staff takes more. Our team can run your marketing, client onboarding and day-to-day operations without adding another person for you to manage.
				</p>
				<p className="mb-4">
					You choose what to hand off and which decisions stay with you. We agree on who owns each task and how you&rsquo;ll see progress.
				</p>
				<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={TEXT_LINK.light}>
					See what we can take off your plate
				</Link>
			</div>
		</section>
	)
}

export function HomeSections({ locale }: { locale: string }) {
	return (
		<PageFrame>
			<Hero locale={locale} />
			<Pillars locale={locale} />
			<AiExamples locale={locale} />
			<Results locale={locale} />
			<Offers locale={locale} />
			<Team locale={locale} />
			<ClosingSection id="talk" locale={locale} />
		</PageFrame>
	)
}
