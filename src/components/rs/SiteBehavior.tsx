'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const all = (root: ParentNode, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))

/** Shows the picked tab's panel: the three businesses on the homepage, and Before / After on My Little Paris. */
function pickTab(tab: HTMLElement) {
	const box = tab.closest('[data-tabs]')
	if (!box) return
	for (const t of all(box, '[data-tab]')) t.setAttribute('aria-pressed', String(t === tab))
	for (const p of all(box, '[data-panel]')) p.hidden = p.dataset.panel !== tab.dataset.tab
}

/** Lights up a step's lines on the card beside it: the examples on the industry pages. */
function pickStep(step: HTMLElement) {
	const box = step.closest('[data-steps]')
	if (!box) return
	const lit = (step.dataset.lines ?? '').split(' ')
	for (const s of all(box, '[data-lines]')) s.setAttribute('aria-pressed', String(s === step))
	all(box, '.rs-line').forEach((line, i) => line.classList.toggle('rs-lit', lit.includes(String(i))))
}

/** Stops the pop-ups and the light at the top of a page, or starts them again. */
function togglePause(button: HTMLElement) {
	const paused = button.closest('.rs-top')?.classList.toggle('rs-paused') ?? false
	button.setAttribute('aria-label', paused ? 'Play the movement' : 'Pause the movement')
}

/**
 * The small moving parts of the 2027 pages, in one place, so the pages themselves stay plain
 * server-rendered markup. The header and the contact form look after themselves.
 */
export function SiteBehavior() {
	const pathname = usePathname()

	useEffect(() => {
		function onClick(e: MouseEvent) {
			const button = (e.target as Element).closest<HTMLElement>('[data-tab], [data-lines], .rs-pause')
			if (!button) return
			if (button.matches('.rs-pause')) togglePause(button)
			else if (button.matches('[data-tab]')) pickTab(button)
			else pickStep(button)
		}
		document.addEventListener('click', onClick)
		return () => document.removeEventListener('click', onClick)
	}, [])

	// The light runs along a ribbon once, when 40% of it is in view, and again only after it has left
	// the screen. The CSS leaves it out for visitors who ask for less motion.
	useEffect(() => {
		const watcher = new IntersectionObserver(
			(entries) => {
				for (const { target, intersectionRatio, isIntersecting } of entries) {
					if (intersectionRatio >= 0.4) target.classList.add('rs-go')
					else if (!isIntersecting) target.classList.remove('rs-go')
				}
			},
			{ rootMargin: '0px 0px -15% 0px', threshold: [0, 0.4] },
		)
		for (const ribbon of all(document, '.rs-lights')) watcher.observe(ribbon)
		return () => watcher.disconnect()
	}, [pathname])

	return null
}
