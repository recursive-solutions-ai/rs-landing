"use client"

import { useEffect, useRef } from "react"

/**
 * Lets the keyboard scroll what is too wide for the screen (WCAG 2.1.1): while it
 * scrolls sideways it takes focus, so the arrow keys move it, and otherwise it adds
 * no stop. Applies to this box itself, or with `selector` to the matching elements
 * inside it, for finished HTML that only the browser can measure. The caller gives
 * whatever scrolls its focus ring.
 */
export function ScrollFocus({
	selector,
	children,
	...box
}: React.ComponentProps<"div"> & { selector?: string }) {
	const root = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = root.current
		if (!el) return
		const targets = selector ? [...el.querySelectorAll(selector)] : [el]
		const update = () => {
			for (const target of targets) {
				if (target.scrollWidth > target.clientWidth) target.setAttribute("tabindex", "0")
				else target.removeAttribute("tabindex")
			}
		}
		const observer = new ResizeObserver(update)
		// The content too: larger text widens it while the box keeps its size.
		for (const target of targets) for (const seen of [target, ...target.children]) observer.observe(seen)
		return () => observer.disconnect()
	}, [selector, children])

	return (
		<div {...box} ref={root}>
			{children}
		</div>
	)
}
