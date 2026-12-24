import { H2, H3_SMALL, SECTION, SPLIT } from "./blocks"

export interface TitledItem {
	title: string
	body: string
}

/** A heading beside a ruled list of short titled entries: what is included, what we set up, common questions. */
export function TitledListSection({ id, heading, items }: { id: string; heading: string; items: ReadonlyArray<TitledItem> }) {
	const headingId = `${id}-h`
	return (
		<section aria-labelledby={headingId} className={`${SECTION} ${SPLIT}`}>
			<h2 id={headingId} className={H2}>
				{heading}
			</h2>
			<ul className="min-w-0">
				{items.map((item) => (
					<li key={item.title} className="border-t border-base-content/40 py-6">
						<h3 className={H3_SMALL}>{item.title}</h3>
						<p className="mt-3 max-w-[52ch]">{item.body}</p>
					</li>
				))}
			</ul>
		</section>
	)
}
