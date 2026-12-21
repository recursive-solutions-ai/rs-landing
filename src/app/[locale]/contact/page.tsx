import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm"
import { contactContextFromParams } from "@/lib/inquiry"

// 2027 Contact (V5.4 prototype copy). The form runs in the inquiry module's
// mode (preview unless switched): nothing here calls Lucy or the Growth Engine.

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

export default async function ContactPage({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
	// Read on the server from the URL, so the preselection renders without
	// JavaScript and survives reload, back and forward.
	const context = contactContextFromParams(await searchParams)
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<section className="mx-auto grid w-full max-w-[1360px] gap-[30px] px-[max(1rem,6vw)] py-[clamp(3.5rem,7vw,7.75rem)] min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]">
				<div className="min-w-0">
					<p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] text-primary before:h-0.5 before:w-[30px] before:shrink-0 before:bg-current md:text-xs">
						Contact
					</p>
					<h1 className="mt-5 max-w-[14ch] text-[clamp(2.25rem,5.3vw,5.625rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance">
						What would you take off your plate?
					</h1>
					<p className="mt-6 max-w-[52ch] text-lg">
						Tell us about one task that keeps landing back on your desk. You can start without a website.
					</p>
					<p className="mt-4 max-w-[52ch] text-lg">
						Use this form so we can route your request. If you have trouble with it, email us.
					</p>
					<a
						href="mailto:team@recursive-solutions.com"
						className={`mt-2 inline-flex min-h-11 items-center rounded-sm border-b border-current font-bold [overflow-wrap:anywhere] hover:border-transparent ${FOCUS}`}
					>
						team@recursive-solutions.com
					</a>
				</div>
				{/* Keyed by the preselection so a client navigation to new params re-renders the default. */}
				<ContactInquiryForm key={context.selected} context={context} />
			</section>
		</div>
	)
}
