'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { BUTTON, INLINE_LINK, SHELL } from '@/components/site/blocks'
import type { ConsentChoice } from '@/lib/analytics-consent'
import { localizedPath } from '@/lib/i18n-utils'
import { GA_ID, chooseConsent, reopenConsent, useConsent } from './consent-store'

const BAR_ID = 'cookie-consent'
const SETTINGS_ID = 'cookie-settings'

/** One style for both, so neither choice stands out. */
const CHOICE = `${BUTTON.light} cursor-pointer justify-center whitespace-nowrap max-[479.98px]:px-2`

/**
 * Says that analytics runs, with an X to close it. Cookie settings in the footer opens the two
 * choices here instead, which is where a visitor opts out. It sits after the skip link in the page, so the keyboard
 * reaches it early. The page gets room for it at the end, so the footer scrolls clear of it.
 * On a very short or zoomed screen it scrolls inside instead of filling the view. Fixed, not
 * sticky: with the scroll padding below, focus on a sticky bar would scroll the page.
 */
export function ConsentBar({ locale }: { locale: string }) {
	const { bar: shown, reopened } = useConsent()
	const bar = useRef<HTMLElement>(null)

	// Keyboard focus must not land behind the bar (WCAG 2.4.11), as SiteHeader does for the
	// top edge, and the end of the page must be able to scroll above it.
	useEffect(() => {
		const el = bar.current
		if (!el) return
		const root = document.documentElement
		const observer = new ResizeObserver(() => {
			root.style.scrollPaddingBottom = `${el.offsetHeight}px`
			document.body.style.paddingBottom = `${el.offsetHeight}px`
		})
		observer.observe(el)
		return () => {
			observer.disconnect()
			root.style.scrollPaddingBottom = ''
			document.body.style.paddingBottom = ''
		}
	}, [shown])

	if (!shown) return null

	const choose = (choice: ConsentChoice) => () => {
		// Back to where the visitor was. On a first visit Tab carries on from here, into the header.
		if (reopened) document.getElementById(SETTINGS_ID)?.focus({ preventScroll: true })
		chooseConsent(choice)
	}

	const policy = (
		<Link href={localizedPath('/cookies', locale)} className={INLINE_LINK.light}>
			Cookie policy
		</Link>
	)

	return (
		<section
			id={BAR_ID}
			ref={bar}
			tabIndex={-1}
			aria-label={shown === 'notice' ? 'Cookie notice' : 'Cookie consent'}
			className="fixed inset-x-0 bottom-0 z-40 max-h-[40dvh] overflow-y-auto border-t border-base-content/60 bg-base-100 text-base-content focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary"
		>
			{shown === 'notice' ? (
				<div className={`${SHELL} flex items-center justify-between gap-4 py-2`}>
					<p className="text-sm">We use cookies to run this site and analytics cookies to see how it&apos;s used. {policy}</p>
					<button
						type="button"
						aria-label="Close cookie notice"
						onClick={choose('dismissed')}
						className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[5px] hover:bg-base-200 focus-ring-light"
					>
						<svg
							aria-hidden="true"
							viewBox="0 0 16 16"
							className="size-4"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
						>
							<path d="M3 3l10 10M13 3L3 13" />
						</svg>
					</button>
				</div>
			) : (
				<div
					className={`${SHELL} flex flex-col gap-3 py-4 min-[850px]:flex-row min-[850px]:items-center min-[850px]:justify-between min-[850px]:gap-8`}
				>
					<p className="max-w-[75ch] text-sm">
						We use essential cookies to run this site. Unless you choose &quot;Essential only&quot;, we also use analytics cookies to see
						how it&apos;s used. {policy}
					</p>
					<div className="grid shrink-0 grid-cols-2 gap-2 min-[480px]:max-[849.98px]:max-w-sm">
						<button type="button" onClick={choose('all')} className={CHOICE}>
							Approve all
						</button>
						<button type="button" onClick={choose('essential')} className={CHOICE}>
							Essential only
						</button>
					</div>
				</div>
			)}
		</section>
	)
}

/** Reopens the bar and moves focus to it. Not rendered, nor what goes `before` it, when there is no analytics to choose about. */
export function CookieSettingsButton({ className, before }: { className: string; before?: React.ReactNode }) {
	if (!GA_ID) return null
	return (
		<>
			{before}
			<button
				type="button"
				id={SETTINGS_ID}
				onClick={() => {
					flushSync(reopenConsent)
					document.getElementById(BAR_ID)?.focus()
				}}
				className={`cursor-pointer ${className}`}
			>
				Cookie settings
			</button>
		</>
	)
}
