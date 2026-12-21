// Shared page frame for the 2027 form pages (Contact, referral review,
// estimate follow-up, V5.4 prototype `.inquiry.pair`): the eyebrow, the H1 and
// the page's own copy on one side, the form on the other, side by side from
// 850px. Server-rendered; each page passes its copy and its form.
export function InquiryPageFrame({
	eyebrow,
	heading,
	children,
	form,
}: {
	eyebrow: React.ReactNode
	heading: React.ReactNode
	/** The copy under the H1. */
	children: React.ReactNode
	form: React.ReactNode
}) {
	return (
		<div data-theme="rs-2027" className="bg-base-100 text-base-content">
			<section className="mx-auto grid w-full max-w-[1360px] gap-[30px] px-[max(1rem,6vw)] py-[clamp(3.5rem,7vw,7.75rem)] min-[850px]:grid-cols-2 min-[850px]:gap-[7vw]">
				<div className="min-w-0">
					<p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] text-primary before:h-0.5 before:w-[30px] before:shrink-0 before:bg-current md:text-xs">
						{eyebrow}
					</p>
					<h1 className="mt-5 max-w-[14ch] text-[clamp(2.25rem,5.3vw,5.625rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance">
						{heading}
					</h1>
					{children}
				</div>
				{form}
			</section>
		</div>
	)
}
