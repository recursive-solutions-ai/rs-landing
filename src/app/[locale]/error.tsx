"use client"

import { PageMessage } from "@/components/site/PageMessage"
import { BUTTON, INLINE_LINK } from "@/components/site/blocks"
import { TEAM_EMAIL } from "@/data/company"

// Error boundary for the locale segment: a render or data failure shows a
// message and a retry instead of a blank screen.
export default function LocaleError({
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return (
		<PageMessage
			heading="We hit an unexpected error."
			body={
				<>
					Try again. If it keeps happening, email{" "}
					<a href={`mailto:${TEAM_EMAIL}`} className={INLINE_LINK.light}>
						{TEAM_EMAIL}
					</a>
					.
				</>
			}
			action={
				<button type="button" onClick={reset} className={BUTTON.light}>
					Try again
				</button>
			}
		/>
	)
}
