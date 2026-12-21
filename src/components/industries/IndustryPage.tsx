import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { localizedPath } from "@/lib/i18n-utils"

// Shared layout for the 2027 Industries hub and industry pages (V5.4 prototype):
// a navy intro, one numbered list, a navy closing band. Server-rendered, no
// motion: hover and focus states only. Each industry page passes its copy; the
// hub reuses the intro and the numbered list.

const SHELL = "mx-auto w-full max-w-[1360px] px-[max(1rem,6vw)]"
const SECTION = `${SHELL} py-[clamp(3.5rem,7vw,7.75rem)]`
// Blue focus ring on light surfaces, light turquoise on navy (blue would not show).
const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
const FOCUS_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
const BUTTON = `inline-flex min-h-11 max-w-full items-center gap-2 rounded-[5px] bg-accent px-5 font-bold text-accent-content hover:underline ${FOCUS_DARK}`
const MORE = `inline-flex min-h-11 items-center gap-1.5 border-b border-current font-bold hover:border-transparent ${FOCUS_LIGHT}`
const H2 = "mt-5 mb-9 max-w-[24ch] text-[clamp(2.25rem,4.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance"

export interface IndustryLink {
	label: string
	href: string
}

export interface IndustryListItem {
	title: string
	body: string
	link: IndustryLink
}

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

function Arrow() {
	return <span aria-hidden="true">{"\u2192"}</span>
}

function CtaButton({ link, locale }: { link: IndustryLink; locale: string }) {
	return (
		<Link href={localizedPath(link.href, locale)} className={BUTTON}>
			{link.label}
			<Arrow />
		</Link>
	)
}

/** Navy page intro; with an image it splits into copy and photo from 850px. */
export function IndustryIntro({
	tag,
	heading,
	body,
	cta,
	image,
	locale,
}: {
	tag: string
	heading: string
	body: string
	cta?: IndustryLink
	image?: { src: StaticImageData; alt: string }
	locale: string
}) {
	return (
		<section aria-labelledby="industry-intro-h" className="bg-neutral text-neutral-content">
			<div
				className={`${SECTION} grid gap-[30px] ${image ? "min-[850px]:grid-cols-2 min-[850px]:items-center min-[850px]:gap-[5vw]" : ""}`}
			>
				<div className="min-w-0">
					<Tag dark>{tag}</Tag>
					<h1
						id="industry-intro-h"
						className="mt-5 max-w-[19ch] text-[clamp(2.25rem,5.3vw,5.625rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance"
					>
						{heading}
					</h1>
					<p className="mt-6 max-w-[52ch] text-lg text-neutral-content/90">{body}</p>
					{cta ? (
						<div className="mt-8">
							<CtaButton link={cta} locale={locale} />
						</div>
					) : null}
				</div>
				{image ? (
					<div className="relative h-[clamp(180px,52vw,425px)] min-w-0 overflow-hidden rounded-[3px] min-[850px]:h-[clamp(280px,33vw,530px)]">
						<Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 850px) 44vw, 100vw" className="object-cover" />
					</div>
				) : null}
			</div>
		</section>
	)
}

/** A numbered list of rows, each with a heading, a short body and one link. */
export function IndustryList({
	id,
	tag,
	heading,
	items,
	locale,
}: {
	id: string
	tag: string
	heading: string
	items: ReadonlyArray<IndustryListItem>
	locale: string
}) {
	const headingId = `${id}-h`
	return (
		<section aria-labelledby={headingId} className={SECTION}>
			<Tag>{tag}</Tag>
			<h2 id={headingId} className={H2}>
				{heading}
			</h2>
			<ol>
				{items.map((item, i) => (
					<li
						key={item.title}
						className="grid grid-cols-[35px_1fr] gap-x-[15px] border-t border-base-content/40 py-8 min-[850px]:grid-cols-[6%_40%_1fr] min-[850px]:gap-x-[2%]"
					>
						<span aria-hidden="true" className="font-bold text-primary">
							{String(i + 1).padStart(2, "0")}
						</span>
						<h3 className="min-w-0 text-[29px] font-semibold leading-tight tracking-[-0.04em] min-[850px]:text-[clamp(1.5625rem,2.7vw,2.75rem)]">
							{item.title}
						</h3>
						<div className="col-start-2 min-w-0 min-[850px]:col-start-3">
							<p className="mb-3 mt-3 min-[850px]:mt-0">{item.body}</p>
							<Link href={localizedPath(item.link.href, locale)} className={MORE}>
								{item.link.label} <Arrow />
							</Link>
						</div>
					</li>
				))}
			</ol>
		</section>
	)
}

/**
 * Navy closing band. The AI-urgency line sits above the body copy (2027 spec);
 * no statistics, no claims of live automation.
 */
export function IndustryClosingBand({
	heading,
	urgency,
	body,
	cta,
	locale,
}: {
	heading: string
	urgency: string
	body: string
	cta: IndustryLink
	locale: string
}) {
	return (
		<section aria-labelledby="industry-band-h" className="bg-neutral text-neutral-content">
			<div className={`${SECTION} flex flex-wrap items-center justify-between gap-9`}>
				<div className="min-w-0 max-w-[60ch]">
					<h2
						id="industry-band-h"
						className="mb-5 max-w-[21ch] text-[clamp(2rem,3.6vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-balance"
					>
						{heading}
					</h2>
					<p className="mb-4 text-lg font-bold text-secondary">{urgency}</p>
					<p className="text-neutral-content/90">{body}</p>
				</div>
				<CtaButton link={cta} locale={locale} />
			</div>
		</section>
	)
}

/** An industry page: intro, one situation with three numbered tasks, closing band. */
export function IndustryPage({
	intro,
	situation,
	band,
	locale,
}: {
	intro: Omit<Parameters<typeof IndustryIntro>[0], "locale">
	situation: { tag: string; heading: string; tasks: readonly [IndustryListItem, IndustryListItem, IndustryListItem] }
	band: Omit<Parameters<typeof IndustryClosingBand>[0], "locale">
	locale: string
}) {
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<IndustryIntro {...intro} locale={locale} />
			<IndustryList id="industry-situation" tag={situation.tag} heading={situation.heading} items={situation.tasks} locale={locale} />
			<IndustryClosingBand {...band} locale={locale} />
		</div>
	)
}
