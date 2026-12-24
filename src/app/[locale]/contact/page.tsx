import { TrackView } from "@/components/analytics/GoogleAnalytics"
import { ContactForm, ContactFormUnavailable } from "@/components/contact/ContactForm"
import { TeamGrid } from "@/components/site/TeamGrid"
import { EM, H1, LEAD, PageFrame, SECTION, SPLIT } from "@/components/site/blocks"
import { contactFormMode } from "@/lib/contact-form-mode"
import { getContactForm, getContactFormFixture } from "@/lib/forms-server"

// Contact, worded as section 5 of the December 23 brief. The questions come from
// Lucy on every request, so an edit there shows without a deploy.
export const dynamic = "force-dynamic"

// Read when the module loads, so a bad CONTACT_FORM_MODE fails the build, not a visitor.
const MODE = contactFormMode()

export default async function ContactPage({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
	// Development only: `/contact?form-fixture=1` shows a sample form, and never sends it.
	const fixture = "form-fixture" in (await searchParams) ? await getContactFormFixture() : null
	const form = fixture ?? (await getContactForm())
	return (
		<PageFrame>
			<TrackView event="contact_view" />
			{/* On phones the form comes before the team; from 850px it fills the right column beside both. */}
			<section
				className={`${SECTION} ${SPLIT} min-[850px]:grid-rows-[auto_1fr] min-[850px]:gap-y-10`}
			>
				<div className="min-w-0">
					<h1 id="contact-h" className={H1}>
						Tell us what&rsquo;s <em className={EM}>on your plate.</em>
					</h1>
					<p className={`${LEAD} mt-6`}>
						You don&rsquo;t need a plan. Tell us what&rsquo;s eating your time, and we&rsquo;ll tell you where we&rsquo;d start.
					</p>
				</div>
				<div className="min-w-0 min-[850px]:col-start-2 min-[850px]:row-span-2 min-[850px]:row-start-1">
					{form ? (
						<ContactForm form={form} mode={fixture ? "demo" : MODE} labelledBy="contact-h" />
					) : (
						<ContactFormUnavailable />
					)}
				</div>
				<div className="min-w-0">
					<TeamGrid />
					<p className={`${LEAD} mt-8 font-bold`}>Our team will reply within one business day.</p>
				</div>
			</section>
		</PageFrame>
	)
}
