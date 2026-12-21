"use client"

import { useState, useSyncExternalStore } from "react"

const noSubscribe = () => () => {}

/**
 * The homepage AI examples switcher. The server renders every panel; until
 * this component hydrates, all of them stay visible and the buttons stay
 * hidden, so a visitor without JavaScript (or whose bundle failed) can read
 * all three examples under their headings and never meets a dead control.
 * Once hydrated, three native toggle buttons pick one panel. Focus stays on
 * the pressed button, and the panel sits in a polite live region.
 *
 * The region only becomes live after hydration, and the default panel keeps
 * its DOM node (same key) while the others are removed, so page load itself
 * announces nothing; only a press does.
 */
export function AiExampleSwitcher({
	examples,
	intro,
	after,
	buttonClassName,
}: {
	examples: readonly { label: string; panel: React.ReactNode }[]
	intro: React.ReactNode
	after: React.ReactNode
	buttonClassName: string
}) {
	// false on the server and during hydration, true afterwards.
	const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false)
	const [selected, setSelected] = useState(0)
	const shown = hydrated ? [examples[selected]] : examples

	return (
		<>
			<div className="min-w-0">
				{intro}
				<div role="group" aria-label="Choose a business example" hidden={!hydrated} className="my-6 flex flex-wrap gap-3">
					{examples.map(({ label }, i) => (
						<button
							key={label}
							type="button"
							aria-pressed={selected === i}
							aria-controls="home-ai-panel"
							onClick={() => setSelected(i)}
							className={buttonClassName}
						>
							{selected === i && <span aria-hidden="true">{"\u2713"}</span>}
							{label}
						</button>
					))}
				</div>
				{after}
			</div>
			<div id="home-ai-panel" aria-live={hydrated ? "polite" : undefined} className="grid min-w-0 content-start gap-12">
				{shown.map(({ label, panel }) => (
					<div key={label}>{panel}</div>
				))}
			</div>
		</>
	)
}
