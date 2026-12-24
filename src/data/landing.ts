import {
	faRobot,
	faMagnifyingGlass,
	faPenRuler,
	faGears,
	faRocket,
	faClipboardList,
	faComments,
	faChartLine,
	faPenNib,
	faMagnet,
	faHandshake,
	faBolt,
	faLayerGroup,
} from "@fortawesome/free-solid-svg-icons"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"

export interface ServiceItem {
	id: string
	icon: IconDefinition
	title: string
	description: string
	href: string
	earlyAccess?: boolean
}

export interface ProcessStep {
	step: number
	title: string
	description: string
	icon: IconDefinition
}

export interface OutcomeItem {
	id: string
	title: string
	category: string
	description: string
}

export interface FrictionSignal {
	label: string
	description: string
	/** The punchline signal — rendered with the primary accent. */
	accent?: boolean
}

export interface OutcomeCard {
	num: string
	label: string
	title: string
	description: string
	/** Optional pill rendered in the card's top-right (accents the card). */
	badge?: string
}

export interface FieldReport {
	label: string
	/** A client's own words, shown in quotation marks. */
	quote?: string
	/** A result card instead of a quote: `heading` is the figure, `body` explains it. */
	heading?: string
	body?: string
	attribution?: string
	/** Our description under the attribution, not the client's words, so no quotation marks. */
	note?: string
	href: string
	linkText: string
	/** The highlighted report — rendered with the primary left accent. */
	accent?: boolean
}

export interface FaqItem {
	question: string
	answer: string
}

export interface Testimonial {
	quote: string
	name: string
	role: string
	initials: string
	accent: "primary" | "accent" | "neutral"
}

export interface ProofStat {
	value: string
	label: string
	accent: "primary" | "accent" | "neutral"
}

export interface FeaturePillarBullet {
	icon: IconDefinition
	label: string
	sub: string
}

export interface FeaturePillar {
	num: string
	eyebrow: string
	headline: string
	promise: string
	bullets: FeaturePillarBullet[]
	visual: "attract" | "engage" | "capture" | "close" | "optimize"
	icon: IconDefinition
}

export interface TeamMember {
	name: string
	role: string
	bio: string
	initials: string
	image?: string
	linkedin?: string
}

export const services: ServiceItem[] = [
	{
		id: "platform",
		icon: faLayerGroup,
		title: "Lucy, the unified platform",
		description:
			"One system that runs your website, content, SEO, lead capture, CRM, and analytics. Replace disconnected tools with a single platform we operate for you.",
		href: "/",
		earlyAccess: true,
	},
	{
		id: "custom-automations",
		icon: faGears,
		title: "Custom automations",
		description:
			"We map the repetitive work across sales, ops, and admin and automate it, so your team spends its hours on what only people can do.",
		href: "/contact",
	},
	{
		id: "bespoke-tools",
		icon: faRobot,
		title: "Bespoke tools & agents",
		description:
			"Internal tools and AI agents built around your workflows, deployed into how your team already works, and monitored so they keep improving.",
		href: "/contact",
	},
	{
		id: "advisory",
		icon: faComments,
		title: "Advisory & consulting",
		description:
			"A hands-on partner as you adopt AI. We help you evaluate, prioritize, and stay ahead, month by month.",
		href: "/contact",
	},
]

export const processSteps: ProcessStep[] = [
	{
		step: 1,
		title: "Map",
		description: "We find the friction points in your daily operation where AI moves the needle most.",
		icon: faMagnifyingGlass,
	},
	{
		step: 2,
		title: "Architect",
		description: "We architect a custom solution tailored to your team's specific tools and habits. A custom wiring diagram for growth.",
		icon: faPenRuler,
	},
	{
		step: 3,
		title: "Deploy",
		description: "We deploy your AI engine and integrate it directly into your existing workflow.",
		icon: faGears,
	},
	{
		step: 4,
		title: "Calibrate",
		description: "We monitor and refine your system to ensure it keeps getting better as you grow.",
		icon: faRocket,
	},
]

export const frictionSignals: FrictionSignal[] = [
	{
		label: "Tool Sprawl",
		description:
			"Six tools that don't talk to each other, each with its own login, export, and blind spot.",
	},
	{
		label: "Manual Bottleneck",
		description:
			"Reports, follow-ups, and hand-offs that stall the moment someone is out of office.",
	},
	{
		label: "Margin Leak",
		description:
			"Hours that quietly convert to payroll cost with nothing to show for them.",
		accent: true,
	},
]

export const outcomeCards: OutcomeCard[] = [
	{
		num: "01",
		label: "Time",
		title: "Recover lost hours.",
		description:
			"Your most repetitive work gets automated so your team focuses on what only they can do.",
	},
	{
		num: "02",
		label: "Stack",
		title: "Replace tool sprawl.",
		description:
			"One unified system handles your website, CRM, content, and analytics, and actually talks to itself.",
	},
	{
		num: "03",
		label: "Fit",
		title: "Built for how you work.",
		description:
			"Every system is designed around your actual workflow, not how off-the-shelf software wants you to operate.",
	},
	{
		num: "04",
		label: "The Difference",
		title: "A partner who stays.",
		description:
			"We monitor, refine, and improve the system after launch. No handoff, no disappearing act.",
	},
]

export const fieldReports: FieldReport[] = [
	{
		label: "Report 01",
		quote: "A fire and forget service.",
		attribution: "Jesse Lipscomb, CEO, Roadmap Tax Services",
		note: "A website rebuild, a blog publishing three days a week (116 articles as of September 22, 2026), and client follow-up that runs from booked to signed to paid on its own.",
		href: "/use-cases/roadmap-tax",
		linkText: "Read the Roadmap Tax story →",
		accent: true,
	},
	{
		label: "Report 02",
		quote:
			"Amazing working with the Recursive Solutions team. Above and beyond, really. They captured the essence of who we are and made it so much easier for the right families to find us online.",
		attribution: "My Little Paris",
		href: "/use-cases/my-little-paris",
		linkText: "Read the My Little Paris story →",
		accent: true,
	},
	{
		label: "Report 03",
		heading: "85% less in unpaid invoices",
		body: "Roadmap Tax's reminders and alerts now go out on their own, with 650+ steps a month running without anyone touching them.",
		href: "/use-cases/roadmap-tax",
		linkText: "Read the Roadmap Tax story →",
		accent: true,
	},
]

export const faqItems: FaqItem[] = [
	{
		question: "Is my firm the right size for this?",
		answer:
			"If you own a professional services firm and too much still waits on you, you're the right size. Most of the firms we work with do roughly $2M to $20M a year. Every engagement is scoped to your operation, so you never pay for capability you don't need.",
	},
	{
		question: "Will this replace my team's jobs?",
		answer:
			"No. We automate the repetitive work that burns people out so your team spends its hours on judgment, relationships, and growth, the things only humans do well. Our systems work alongside your people, not in place of them.",
	},
	{
		question: "Do we have to replace the tools we already use?",
		answer:
			"No. We map how your team actually works and build around your existing stack. If one tool is the thing causing the friction, we'll make the case for replacing it and show you the math. The decision stays yours.",
	},
	{
		question: "How fast will we see results?",
		answer:
			"Fast. We build incrementally instead of disappearing for six months. The Map phase takes days, and your first working system typically ships in weeks, so value shows up early and compounds from there.",
	},
	{
		question: "How does pricing work?",
		answer:
			"No surprises. Every engagement is scoped from your Friction Audit. Builds are priced as fixed projects, and ongoing operation runs as a flat monthly plan. You'll see real numbers before you commit to anything.",
	},
	{
		question: "Is our firm's data safe?",
		answer:
			"Yes. Your data stays yours. Your AI Experts are trained on your knowledge, not fed into the open web, and we walk you through exactly how and where your information is stored and used.",
	},
	{
		question: "What happens on the discovery call?",
		answer:
			"Thirty minutes, no pitch deck. We learn how your firm runs today and where the owner's time is going. You leave with a Friction Audit: an honest read on where you stand and where AI would actually pay off. No pressure to buy anything.",
	},
]

export const outcomes: OutcomeItem[] = [
	{
		id: "outcome-1",
		title: "Workflow Automation",
		category: "Operations",
		description:
			"Eliminate repetitive tasks across sales, ops, and admin. Free your team to focus on the work that actually moves the needle.",
	},
	{
		id: "outcome-2",
		title: "AI Agent Deployment",
		category: "Customer Experience",
		description:
			"24/7 intelligent agents for customer support, internal ops, or data processing. Working alongside your team, not replacing it.",
	},
	{
		id: "outcome-3",
		title: "Operational Intelligence",
		category: "Data & Insights",
		description:
			"Dashboards and alerts that turn raw business data into decisions. Spot trends, surface anomalies, act faster.",
	},
	{
		id: "outcome-4",
		title: "Content & Communication",
		category: "Marketing",
		description:
			"AI-assisted content creation, translation, and personalized outreach, so your team produces more without burning out.",
	},
]

export const testimonials: Testimonial[] = [
	{
		quote:
			"I knew we had inefficiencies. I just didn't know where. Recursive delivered us a blueprint with a clear diagnosis of how our business actually runs, a prioritized roadmap, and a team that could execute it. No fluff, just results.",
		name: "Founder",
		role: "Strategy Engagement",
		initials: "FD",
		accent: "primary",
	},
	{
		quote:
			"We were making decisions off gut instinct and reports that were already stale. Recursive built us a live KPI dashboard that updates automatically every month. Now I walk into every leadership meeting knowing exactly where we stand. It changed how we run the company.",
		name: "CEO",
		role: "Leadership Team",
		initials: "CE",
		accent: "primary",
	},
	{
		quote:
			"We needed to move our entire client base to a new billing model without losing revenue or relationships. Recursive built the migration system that made it possible. What would have taken months of manual work got done in weeks. Smoother than I ever expected.",
		name: "Operations Lead",
		role: "Client Migration",
		initials: "OL",
		accent: "accent",
	},
	{
		quote:
			"Our team was spending hours on tasks that should have taken minutes. Recursive came in, built AI tools directly into how our team works, and the difference showed up fast. Not in a report, but in how our people actually operate every day.",
		name: "Team Director",
		role: "Operations",
		initials: "TD",
		accent: "neutral",
	},

]

export const featurePillars: FeaturePillar[] = [
	{
		num: "01",
		eyebrow: "Attract",
		headline: "Be found. Built to convert.",
		promise:
			"A site engineered to rank, get cited by AI, and turn traffic into leads.",
		icon: faChartLine,
		visual: "attract",
		bullets: [
			{
				icon: faPenRuler,
				label: "Conversion-first design",
				sub: "Pages built around how your customers buy.",
			},
			{
				icon: faMagnifyingGlass,
				label: "Search-ready SEO",
				sub: "Every page ships optimized.",
			},
			{
				icon: faRobot,
				label: "Generative Engine Optimization",
				sub: "Cited by ChatGPT, Gemini, and Perplexity.",
			},
		],
	},
	{
		num: "02",
		eyebrow: "Engage",
		headline: "Publish every day, not every quarter.",
		promise:
			"AI Experts trained on your business write the blog and run your social.",
		icon: faPenNib,
		visual: "engage",
		bullets: [
			{
				icon: faPenNib,
				label: "AI-written blog posts",
				sub: "Scheduled, optimized, on-brand.",
			},
			{
				icon: faComments,
				label: "Multi-platform social",
				sub: "One idea. Every channel.",
			},
			{
				icon: faRobot,
				label: "Custom AI Experts",
				sub: "Trained on your knowledge, not the open web.",
			},
		],
	},
	{
		num: "03",
		eyebrow: "Capture",
		headline: "Turn visitors into leads.",
		promise:
			"Every form, asset, and outreach drops straight into your pipeline.",
		icon: faMagnet,
		visual: "capture",
		bullets: [
			{
				icon: faMagnet,
				label: "Embeddable forms",
				sub: "Drop in anywhere. Lands in your CRM.",
			},
			{
				icon: faMagnifyingGlass,
				label: "Lead finder",
				sub: "Outbound that surfaces fit accounts.",
			},
			{
				icon: faClipboardList,
				label: "Gated assets",
				sub: "Files become qualified opt-ins.",
			},
		],
	},
	{
		num: "04",
		eyebrow: "Convert",
		headline: "Leads land. Replies go out. Instantly.",
		promise:
			"Every form submission routes straight to your inbox with an auto-reply firing in seconds.",
		icon: faHandshake,
		visual: "close",
		bullets: [
			{
				icon: faHandshake,
				label: "Auto-routing",
				sub: "Lead lands straight in your CRM.",
			},
			{
				icon: faBolt,
				label: "Instant response",
				sub: "Auto-reply fires in seconds.",
			},
			{
				icon: faClipboardList,
				label: "Full lead context",
				sub: "Every field captured and stored.",
			},
		],
	},
	{
		num: "05",
		eyebrow: "Optimize",
		headline: "Reclaim your team's time.",
		promise:
			"Your unified system automates the repetitive work so your team can do what only humans can.",
		icon: faBolt,
		visual: "optimize",
		bullets: [
			{
				icon: faGears,
				label: "Workflow automation",
				sub: "Cut the manual handoffs.",
			},
			{
				icon: faBolt,
				label: "Always-on optimization",
				sub: "Gets better every run.",
			},
			{
				icon: faRocket,
				label: "Hours saved weekly",
				sub: "Reinvest in growth, not admin.",
			},
		],
	},
]

export const team: TeamMember[] = [
	{
		image: "/jake.jpg",
		name: "Jake",
		role: "CEO & Strategy",
		bio: "Jake runs operations at Roadmap Tax, a San Diego tax strategy firm, and built Recursive from what worked there. He works directly with owners to find where the firm still runs on them, then defines the fix before any technology is recommended.",
		initials: "J",
		linkedin: "https://www.linkedin.com/in/jake-johnson-recursive/",
	},
	{
		image: "/luc.jpg",
		name: "Luc",
		role: "COO & Operations",
		bio: "Spent his career making businesses run better. Focused on turning complex AI capabilities into simple, practical tools that teams actually use.",
		initials: "L",
		linkedin: "https://www.linkedin.com/in/luc-harrington-31696234/",
	},
	{
		image: "/denis.jpg",
		name: "Denis",
		role: "CTO & AI Architecture",
		bio: "The builder. Designs and develops the AI systems that power everything we deliver, custom-built for real businesses, not theoretical use cases.",
		initials: "D",
		linkedin: "https://www.linkedin.com/in/desduvauchelle/",
	},
]

export interface LucyExpert {
	name: string
	role: string
	blurb: string
	initial: string
}

export const lucyExperts: LucyExpert[] = [
	{ name: "Nancy", role: "Marketing", blurb: "Writes and schedules content in your brand voice.", initial: "N" },
	{ name: "Sam", role: "Support", blurb: "Answers customers around the clock.", initial: "S" },
	{ name: "Fran", role: "Finance", blurb: "Keeps the numbers and reports current.", initial: "F" },
	{ name: "Otto", role: "Onboarding", blurb: "Gets new clients moving without the back-and-forth.", initial: "O" },
]
