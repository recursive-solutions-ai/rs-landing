import { H1, PageFrame, SECTION, SPLIT } from "@/components/site/blocks"

// Shared page frame for the 2027 form pages (Contact, referral review,
// estimate follow-up, V5.4 prototype `.inquiry.pair`): the H1 and the
// page's own copy on one side, the form on the other, side by side from 850px.
// Server-rendered; each page passes its copy and its form.
export function InquiryPageFrame({
	heading,
	children,
	form,
}: {
	heading: React.ReactNode
	/** The copy under the H1. */
	children: React.ReactNode
	form: React.ReactNode
}) {
	return (
		<PageFrame>
			<section className={`${SECTION} ${SPLIT}`}>
				<div className="min-w-0">
					<h1 className={`${H1} max-w-[14ch]`}>{heading}</h1>
					{children}
				</div>
				{form}
			</section>
		</PageFrame>
	)
}
