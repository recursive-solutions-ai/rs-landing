import { H1, LEAD, PageFrame, SECTION } from "./blocks"

/** A page that only says what went wrong and what to do next: not found, or an error. */
export function PageMessage({ heading, body, action }: { heading: string; body: React.ReactNode; action: React.ReactNode }) {
	return (
		<PageFrame>
			<div className={SECTION}>
				<h1 className={`${H1} max-w-[19ch]`}>{heading}</h1>
				<p className={`${LEAD} mt-6`}>{body}</p>
				<div className="mt-8">{action}</div>
			</div>
		</PageFrame>
	)
}
