import Image from "next/image"
import { FIGURE, H3, H3_SMALL, INLINE_LINK, LEAD, SHELL, SPLIT } from "@/components/site/blocks"
import { ScrollFocus } from "@/components/site/ScrollFocus"

// The pieces a case study's story is built from. Headings step down from
// `StorySection` (h2) through `STORY_H3` to `STORY_H4`; no labels above them.

/** Layout and spacing of one band of a case study. */
export const STORY = `${SHELL} py-[clamp(3rem,5.5vw,5.5rem)]`
export const STORY_H3 = H3_SMALL
export const STORY_H4 = "text-lg font-bold leading-snug"
/** Running text; captions and notes use `NOTE`. */
export const TEXT = "max-w-[62ch]"
export const NOTE = "max-w-[75ch] text-sm leading-relaxed text-base-content/80"

/** Two screenshots next to each other from 850px. */
export const SIDE_BY_SIDE = "grid gap-10 min-[850px]:grid-cols-2 min-[850px]:gap-[22px]"

/** A link to another site, in a new tab. `className` defaults to the look of a link inside text. */
export function ExternalLink({
	href,
	className = INLINE_LINK.light,
	children,
}: {
	href: string
	className?: string
	children: React.ReactNode
}) {
	return (
		<a href={href} target="_blank" rel="noopener noreferrer" className={className}>
			{children}
			<span className="sr-only"> (opens in a new tab)</span>
		</a>
	)
}

/**
 * One section of the story. With `side` (which may be empty) the heading stands
 * in a left column over `side`, beside the content; without it, above the content.
 */
export function StorySection({
	id,
	heading,
	slate = false,
	side,
	children,
}: {
	id: string
	heading: string
	/** Slate background instead of warm white. */
	slate?: boolean
	side?: React.ReactNode
	children: React.ReactNode
}) {
	const headingId = `${id}-h`
	const title = (
		<h2 id={headingId} className={`${H3} max-w-[24ch] text-balance`}>
			{heading}
		</h2>
	)
	return (
		<section id={id} aria-labelledby={headingId} className={slate ? "bg-base-200" : "border-t border-base-300"}>
			{side === undefined ? (
				<div className={STORY}>
					{title}
					{children}
				</div>
			) : (
				<div className={`${STORY} ${SPLIT}`}>
					<div className="min-w-0">
						{title}
						{side}
					</div>
					<div className="min-w-0">{children}</div>
				</div>
			)}
		</section>
	)
}

/** Sections of a sentence or two each: two to a row from 850px, stacked and ruled below that. */
export function ShortSections({ sections }: { sections: ReadonlyArray<{ id: string; heading: string; body: string }> }) {
	return (
		<div className="border-t border-base-300">
			<div className={`${SHELL} grid min-[850px]:grid-cols-2 min-[850px]:gap-x-[7vw]`}>
				{sections.map(({ id, heading, body }) => (
					<section
						key={id}
						id={id}
						aria-labelledby={`${id}-h`}
						className="min-w-0 border-base-300 py-[clamp(3rem,5.5vw,5.5rem)] not-first:border-t min-[850px]:nth-2:border-t-0"
					>
						<h2 id={`${id}-h`} className={`${H3} max-w-[24ch] text-balance`}>
							{heading}
						</h2>
						<p className={`${LEAD} mt-8`}>{body}</p>
					</section>
				))}
			</div>
		</div>
	)
}

/** The customer's own words, with their photo beside them if there is one. */
export function Testimonial({
	quote,
	name,
	detail,
	image,
}: {
	quote: string
	name: string
	/** Follows the name, for example the company. */
	detail?: string
	image?: { src: string; alt: string; width: number; height: number }
}) {
	return (
		<section aria-label="Customer testimonial" className="border-t border-base-300">
			<figure className={`${STORY} ${image ? "grid items-center gap-8 min-[850px]:grid-cols-[22rem_1fr] min-[850px]:gap-[5vw]" : ""}`}>
				{image ? (
					<Image {...image} alt={image.alt} sizes="(min-width: 850px) 352px, 288px" className="h-auto w-full max-w-72 rounded-[3px] min-[850px]:max-w-none" />
				) : null}
				<div className="min-w-0">
					<blockquote className="max-w-[40ch] font-display text-[clamp(1.5rem,2.7vw,2.5rem)] leading-snug">
						<p>{quote}</p>
					</blockquote>
					<figcaption className="mt-6">
						<span className="font-bold">{name}</span>
						{detail ? `, ${detail}` : null}
					</figcaption>
				</div>
			</figure>
		</section>
	)
}

/** Short titled entries, ruled; numbered when they happen in order. */
export function StoryList({
	items,
	numbered = false,
}: {
	items: ReadonlyArray<readonly [title: string, body: string]>
	numbered?: boolean
}) {
	const List = numbered ? "ol" : "ul"
	return (
		<List className="min-w-0">
			{items.map(([title, body], i) => (
				<li key={title} className="flex gap-5 border-t border-base-content/40 py-6">
					{numbered ? (
						<span aria-hidden="true" className={`${STORY_H3} w-6 shrink-0 text-primary`}>
							{i + 1}
						</span>
					) : null}
					<div className="min-w-0">
						<h3 className={STORY_H3}>{title}</h3>
						<p className={`${TEXT} mt-3`}>{body}</p>
					</div>
				</li>
			))}
		</List>
	)
}

/** A boxed aside. It takes the other background, so say when the section is slate. */
export function Panel({ onSlate = false, className = "", children }: { onSlate?: boolean; className?: string; children: React.ReactNode }) {
	return (
		<div className={`rounded-[3px] p-6 md:p-8 ${onSlate ? "bg-base-100" : "bg-base-200"} ${className}`}>{children}</div>
	)
}

/** A screenshot that opens full size in a new tab, with its caption. */
export function Screenshot({
	src,
	alt,
	width,
	height,
	subject,
	sizes,
	hint,
	children,
}: {
	src: string
	alt: string
	width: number
	height: number
	/** What the screenshot shows, for screen readers. */
	subject: string
	sizes: string
	/** Visible text under the image, inside the link. */
	hint?: string
	/** The caption. */
	children: React.ReactNode
}) {
	return (
		<figure className="min-w-0">
			<a
				href={src}
				target="_blank"
				rel="noopener noreferrer"
				// Starts with the words on screen, so voice control finds the link by them.
				aria-label={`${hint ?? "View full-size screenshot"}: ${subject} (opens in a new tab)`}
				className="block overflow-hidden rounded-[3px] border border-base-300 bg-white text-primary hover:border-primary hover:text-base-content focus-ring-light"
			>
				<Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
				{hint ? <span className="block border-t border-base-300 px-4 py-3 text-sm font-bold">{hint}</span> : null}
			</a>
			<figcaption className={`${NOTE} mt-4`}>{children}</figcaption>
		</figure>
	)
}

/** One large figure for the `side` column of a section. */
export function SideFigure({ figure, label, note }: { figure: string; label: string; note: string }) {
	return (
		<div className="mt-8">
			<p className={FIGURE}>{figure}</p>
			<p className={`${STORY_H4} mt-3`}>{label}</p>
			<p className={`${NOTE} mt-2`}>{note}</p>
		</div>
	)
}

/** The two dates or periods a comparison covers. */
export function ComparedDates(periods: Record<"before" | "after", readonly [label: string, dates: string]>) {
	return (
		<dl className="mt-9 grid gap-6 sm:grid-cols-2">
			{[periods.before, periods.after].map(([label, dates]) => (
				<div key={label} className="border-t border-base-content/40 pt-4">
					<dt>{label}</dt>
					<dd className="mt-1 text-lg font-bold">{dates}</dd>
				</div>
			))}
		</dl>
	)
}

/** Before and after figures by metric. `total` is a last row in bold. */
export function BeforeAfterTable({
	caption,
	rows,
	total,
	firstColumn = "Metric",
}: {
	caption?: string
	rows: ReadonlyArray<readonly [metric: string, before: string, after: string]>
	total?: readonly [metric: string, before: string, after: string]
	firstColumn?: string
}) {
	const cell = "py-4 pr-4 align-top last:pr-0"
	return (
		<ScrollFocus role="group" aria-label={caption ?? "Before and after"} className="mt-9 overflow-x-auto focus-ring-light">
			<table className="w-full text-left max-[359.98px]:text-sm">
				{caption ? <caption className="pb-4 text-left font-bold">{caption}</caption> : null}
				<thead>
					<tr className="border-b border-base-content/40 text-base-content/80">
						{[firstColumn, "Before", "After"].map((name) => (
							<th key={name} scope="col" className={`${cell} font-normal`}>
								{name}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{(total ? [...rows, total] : rows).map((row) => (
						<tr key={row[0]} className="border-b border-base-content/20">
							<th scope="row" className={`${cell} ${row === total ? "font-bold" : "font-normal"}`}>
								{row[0]}
							</th>
							<td className={`${cell} tabular-nums ${row === total ? "font-bold" : ""}`}>{row[1]}</td>
							<td className={`${cell} font-bold tabular-nums`}>{row[2]}</td>
						</tr>
					))}
				</tbody>
			</table>
		</ScrollFocus>
	)
}

/** Up to four figures in a row, each with a label above and a note below. */
export function StatRow({ stats }: { stats: ReadonlyArray<readonly [label: string, value: string, note: string]> }) {
	return (
		<dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 min-[850px]:grid-cols-4">
			{stats.map(([label, value, note]) => (
				<div key={label} className="flex min-w-0 flex-col border-t border-base-content/40 pt-4">
					<dt className="font-bold">{label}</dt>
					<dd className="mt-3 text-[clamp(1.5rem,2.7vw,2.5rem)] font-semibold leading-none tracking-[-0.04em] text-primary">{value}</dd>
					<dd className="mt-3 text-sm">{note}</dd>
				</div>
			))}
		</dl>
	)
}

/** Detail most readers skip, behind a summary line. */
export function MoreDetail({ id, summary, children }: { id?: string; summary: string; children: React.ReactNode }) {
	return (
		<details id={id} className="mt-10 scroll-mt-4 border-y border-base-content/40 py-2">
			<summary className="cursor-pointer rounded-[2px] py-2.5 font-bold hover:text-primary focus-ring-light">{summary}</summary>
			<div className={`${NOTE} space-y-4 pt-2 pb-4`}>{children}</div>
		</details>
	)
}
