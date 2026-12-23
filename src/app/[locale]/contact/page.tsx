import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm"
import { InquiryPageFrame } from "@/components/inquiry/InquiryPageFrame"
import { LEAD, TEXT_LINK } from "@/components/site/blocks"
import { contactContextFromParams } from "@/lib/inquiry"

// 2027 Contact (V5.4 prototype copy). The form runs in the inquiry module's
// mode (preview unless switched): nothing here calls Lucy or the Growth Engine.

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
			heading="What would you take off your plate?"
			// Keyed by the preselection so a client navigation to new params re-renders the default.
			form={<ContactInquiryForm key={context.selected} context={context} />}
		>
			<p className={`${LEAD} mt-6`}>
				Tell us about one task that keeps landing back on your desk. You can start without a website.
			</p>
			<p className={`${LEAD} mt-4`}>
				Use this form so we can route your request. If you have trouble with it, email us.
			</p>
			<a
				href="mailto:team@recursive-solutions.com"
				className={`${TEXT_LINK.light} mt-2 [overflow-wrap:anywhere]`}
			>
				team@recursive-solutions.com
			</a>
		</InquiryPageFrame>
	)
}
