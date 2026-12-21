import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { PLACEHOLDER_PATH } from "@/components/chrome/chrome-links"
import { localizedPath } from "@/lib/i18n-utils"
import { AiExampleSwitcher } from "./AiExampleSwitcher"
import craftsman from "./images/craftsman-workbench.jpg"
import meeting from "./images/office-meeting.jpg"
import plans from "./images/architect-plans.jpg"
import florist from "./images/florist-shop.jpg"

// 2027 homepage (V5.4 prototype copy, hero per the 2027 spec). Server-rendered,
// no motion: hover and focus states only.

const SHELL = "mx-auto w-full max-w-[1360px] px-[max(1rem,6vw)]"
const SECTION = `${SHELL} py-[clamp(3.5rem,7vw,7.75rem)]`
// Blue focus ring on light surfaces, light turquoise on navy (blue would not show).
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
const BUTTON = `inline-flex min-h-11 items-center gap-2 rounded-[5px] bg-accent px-5 font-bold text-accent-content hover:underline ${FOCUS_DARK}`
const MORE = "inline-flex min-h-11 items-center gap-1.5 self-start border-b border-current font-bold hover:border-transparent"
const H2 = "mt-5 mb-9 text-[clamp(2.25rem,4.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance"
const EM = "font-display font-normal italic"

function Tag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
	return (
		<p
			className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] before:h-0.5 before:w-[30px] before:shrink-0 before:bg-current md:text-xs ${
				dark ? "text-secondary" : "text-primary"
			}`}
		>
			{children}
		</p>
	)
}

function Arrow({ children = "\u2192" }: { children?: string }) {
	return <span aria-hidden="true">{children}</span>
}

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
		figure: "2.7\u00d7",
		label: "Google search impressions",
		body: "A family caf\u00e9 went from about 7,980 to 21,700 impressions across two 19-day periods.",
		link: "See the caf\u00e9 project",
		href: "/use-cases/my-little-paris",
	},
	{
		figure: "2.3\u00d7",
		label: "Daily blog clicks from Google",
		body: "An education platform went from 5.0 to 11.4 clicks per day, comparing two 90-day periods.",
		link: "See the publishing project",
		href: "/use-cases/livecase",
	},
	{
		figure: "31 of 31",
		label: "Pages with structured firm details",
		body: "We added machine-readable information about an advisory firm to every page, up from zero.",
		link: "See the site rebuild",
		href: "/use-cases/mantle-tax",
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

// Roles from the prototype's About page ("Jake · Strategy" ...); Kyle shows initials until his photo arrives.
const PEOPLE: ReadonlyArray<{ name: string; role: string; photo?: string; initials?: string }> = [
	{ name: "Jake", role: "Strategy", photo: "/jake.jpg" },
	{ name: "Luc", role: "Operations", photo: "/luc.jpg" },
	{ name: "Denis", role: "Technology", photo: "/denis.jpg" },
	{ name: "Kyle Storm", role: "Engineer", initials: "KS" },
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
					<Tag dark>Growth &amp; operations for small businesses</Tag>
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
						<Link href={localizedPath("/contact", locale)} className={BUTTON}>
							Talk to our team
							<Arrow />
						</Link>
						<a href="#services" className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm font-bold underline-offset-[5px] hover:underline ${FOCUS_DARK}`}>
							Explore services
							<Arrow>{"\u2193"}</Arrow>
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
							className={`inline-flex min-h-11 items-center gap-2.5 rounded-sm font-bold underline-offset-[5px] before:size-1.5 before:rounded-full before:bg-accent hover:underline min-[850px]:text-base ${FOCUS_DARK}`}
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
		<section id="services" aria-labelledby="home-services-h" className={`${SECTION} scroll-mt-16`}>
			<Tag>Three ways to work with us</Tag>
			<h2 id="home-services-h" className={H2}>
				What do you need <em className={EM}>right now?</em>
			</h2>
			<div className="grid gap-8 min-[850px]:grid-cols-3 min-[850px]:gap-[22px]">
				{PILLARS.map((p) => (
					<article key={p.id} id={p.id} className="flex min-w-0 flex-col border-t border-base-300 pt-4">
						<div className="relative mb-5 h-60 overflow-hidden bg-neutral min-[850px]:h-[clamp(170px,16vw,275px)]">
							<Image
								src={p.image}
								alt={p.alt}
								fill
								sizes="(min-width: 850px) 30vw, 100vw"
								className="object-cover"
							/>
						</div>
						<h3 className="text-[clamp(1.75rem,2.7vw,2.875rem)] font-semibold leading-tight tracking-[-0.04em]">{p.title}</h3>
						<p className="my-4">{p.body}</p>
						<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={`${MORE} mt-auto ${FOCUS_LIGHT}`}>
							{p.link} <Arrow />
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
				<p className="text-[11px] font-bold uppercase tracking-[1.5px] text-secondary md:text-xs">Illustrative example</p>
				<h3 className="mt-2 mb-4 text-[clamp(1.5rem,2.2vw,1.95rem)] font-semibold leading-tight tracking-[-0.03em]">{example.label}</h3>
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
				<Link href={localizedPath(example.href, locale)} className={`${MORE} mt-2 ${FOCUS_DARK}`}>
					{example.link} <Arrow />
				</Link>
			</article>
		),
	}))
	return (
		<section id="industries" aria-labelledby="home-ai-h" className="bg-neutral text-neutral-content">
			<div className={`${SECTION} grid gap-8 min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]`}>
				<AiExampleSwitcher
					examples={examples}
					buttonClassName={`inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-content/60 px-[18px] text-sm font-bold hover:underline aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-content ${FOCUS_DARK}`}
					intro={
						<>
							<Tag dark>AI and automation &middot; Examples</Tag>
							<h2 id="home-ai-h" className={H2}>
								Are you ready for <em className={`${EM} text-secondary`}>the age of AI?</em>
							</h2>
							<p className="max-w-[48ch]">
								AI can draft replies and summarize open work. We connect the tools, check the results and flag decisions for your team. Choose an example to see how it works.
							</p>
						</>
					}
					after={
						<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={`${MORE} mt-6 ${FOCUS_DARK}`}>
							Explore AI and automation <Arrow />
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
			<Tag>From client projects</Tag>
			<h2 id="home-work-h" className={H2}>
				What changed <em className={EM}>after launch?</em>
			</h2>
			<div className="grid gap-8 min-[850px]:grid-cols-3 min-[850px]:gap-[22px]">
				{RESULTS.map((r) => (
					<article key={r.href} className="flex min-w-0 flex-col border-t border-base-300 pt-4">
						{/* Number and label stay together, also on mobile. */}
						<h3 className="my-4 text-[clamp(2.625rem,4.5vw,5.125rem)] font-semibold leading-none tracking-[-0.05em] text-primary">
							{r.figure}
							<span className="mt-3 block text-lg font-bold tracking-normal text-base-content md:text-[19px]">{r.label}</span>
						</h3>
						<p className="mb-4">{r.body}</p>
						<Link href={localizedPath(r.href, locale)} className={`${MORE} mt-auto ${FOCUS_LIGHT}`}>
							{r.link} <Arrow />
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
			<div className={`${SECTION} grid gap-8 min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]`}>
				<div className="min-w-0">
					<Tag>Two free ways to start</Tag>
					<h2 id="home-offers-h" className={`${H2} mb-0`}>
						Bring us one <em className={EM}>real problem.</em>
					</h2>
					<p className="mt-5 max-w-[48ch]">We&rsquo;ll send something you can put to work yourself. No customer names or records needed.</p>
				</div>
				<div className="grid min-w-0 gap-8">
					{OFFERS.map((o) => (
						<article key={o.href} className="flex flex-col border-t border-base-content/40 pt-5">
							<h3 className="text-[clamp(1.5rem,2.2vw,1.95rem)] font-semibold leading-tight tracking-[-0.03em]">{o.title}</h3>
							<p className="my-4">{o.body}</p>
							<Link href={localizedPath(o.href, locale)} className={`${MORE} ${FOCUS_LIGHT}`}>
								{o.link} <Arrow />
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
		<section id="about" aria-labelledby="home-team-h" className={`${SECTION} grid gap-8 min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]`}>
			<div className="min-w-0">
				<Tag>Your operations team</Tag>
				<h2 id="home-team-h" className={H2}>
					More capacity. <em className={EM}>Less overhead.</em>
				</h2>
				<ul className="flex flex-wrap gap-x-5 gap-y-6 text-center">
					{PEOPLE.map((person) => (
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
			<div className="min-w-0 min-[850px]:pt-[4.5rem]">
				<p className="mb-4">
					Hiring takes time. Managing new staff takes more. Our team can run your marketing, client onboarding and day-to-day operations without adding another person for you to manage.
				</p>
				<p className="mb-4">
					You choose what to hand off and which decisions stay with you. We agree on who owns each task and how you&rsquo;ll see progress.
				</p>
				<Link href={localizedPath(PLACEHOLDER_PATH, locale)} className={`${MORE} ${FOCUS_LIGHT}`}>
					See what we can take off your plate <Arrow />
				</Link>
			</div>
		</section>
	)
}

function ClosingBand({ locale }: { locale: string }) {
	return (
		<section id="talk" aria-labelledby="home-talk-h" className="bg-neutral text-neutral-content">
			<div className={SECTION}>
				<Tag dark>Start a conversation</Tag>
				<h2 id="home-talk-h" className={H2}>
					What would you take <em className={`${EM} text-secondary`}>off your plate?</em>
				</h2>
				<p className="max-w-[52ch]">
					Tell us where you&rsquo;re getting stuck. We&rsquo;ll talk through what to tackle first and what our team could take on.
				</p>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<Link href={localizedPath("/contact", locale)} className={BUTTON}>
						Talk to our team
						<Arrow />
					</Link>
					<a
						href="mailto:team@recursive-solutions.com"
						className={`inline-flex min-h-11 items-center rounded-sm font-bold underline underline-offset-4 [overflow-wrap:anywhere] hover:no-underline ${FOCUS_DARK}`}
					>
						team@recursive-solutions.com
					</a>
				</div>
				{/* Target for old `/#final-capture` links (the Lucy V2 home's review form). */}
				<p id="final-capture" className="mt-10 scroll-mt-20 border-t border-neutral-content/25 pt-5 text-sm">
					Looking for the free SEO + GEO review?{" "}
					<Link
						href={localizedPath("/free-seo-geo-review", locale)}
						className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm font-bold underline underline-offset-4 hover:no-underline ${FOCUS_DARK}`}
					>
						Request your free review <Arrow />
					</Link>
				</p>
			</div>
		</section>
	)
}

export function HomeSections({ locale }: { locale: string }) {
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<Hero locale={locale} />
			<Pillars locale={locale} />
			<AiExamples locale={locale} />
			<Results locale={locale} />
			<Offers locale={locale} />
			<Team locale={locale} />
			<ClosingBand locale={locale} />
		</div>
	)
}
