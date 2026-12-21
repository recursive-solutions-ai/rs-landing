import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm"
import { InquiryPageFrame } from "@/components/inquiry/InquiryPageFrame"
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
		<InquiryPageFrame
			eyebrow="Contact"
			heading="What would you take off your plate?"
			// Keyed by the preselection so a client navigation to new params re-renders the default.
			form={<ContactInquiryForm key={context.selected} context={context} />}
		>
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
		</InquiryPageFrame>
	)
}
