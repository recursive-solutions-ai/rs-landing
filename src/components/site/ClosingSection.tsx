import { CtaButton, EM, H2, LEAD, SECTION } from "./blocks"

/**
 * The section that ends a page: full width, centered, one button. It carries
 * its own theme so it can also close a page that is not in the 2027 design yet.
 */
export function ClosingSection({ id, locale }: { id?: string; locale: string }) {
	return (
		<section id={id} aria-labelledby="closing-h" data-theme="rs-2027" className="bg-neutral text-neutral-content">
			<div className={`${SECTION} flex flex-col items-center text-center`}>
				<h2 id="closing-h" className={H2}>
					What would you take <em className={`${EM} text-secondary`}>off your plate?</em>
				</h2>
				<p className={`${LEAD} mt-6 mb-8`}>
					Tell us where you&rsquo;re getting stuck. We&rsquo;ll talk through what to tackle first.
				</p>
				<CtaButton locale={locale} surface="dark" />
			</div>
		</section>
	)
}
