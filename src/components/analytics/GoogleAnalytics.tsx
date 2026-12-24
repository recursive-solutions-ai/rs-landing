'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { CLICK_SESSION_KEY, type ConsentState, expireAnalyticsCookies } from '@/lib/analytics-consent'
import { GA_ID, useConsent } from './consent-store'

type EventName = 'cta_click' | 'contact_view' | 'form_submit' | (string & {})

export function trackEvent(name: EventName, params?: Record<string, string>) {
	if (typeof window !== 'undefined' && 'gtag' in window) {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		;(window as any).gtag('event', name, params)
	}
}

type AnalyticsWindow = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>

/**
 * Turns analytics on. Safe to call again. Google ignores an event queued before `config`, so
 * whatever sends one as soon as the visitor approves calls this first, in any order.
 */
export function startAnalytics(id: string) {
	const w = window as unknown as AnalyticsWindow
	// Google's own off switch: a script that is already loaded sends nothing and sets no cookie while it is true.
	w[`ga-disable-${id}`] = false
	if (w.gtag) return
	const dataLayer = (w.dataLayer ??= [])
	w.gtag = function () {
		// Google reads the `arguments` object itself; an array is ignored.
		// eslint-disable-next-line prefer-rest-params
		dataLayer.push(arguments)
	}
	w.gtag('js', new Date())
	w.gtag('config', id)
}

type Analytics = ConsentState['analytics']

/** Google's script, or null while the visitor has not approved it. */
export function analyticsScript(analytics: Analytics, id: string | undefined): string | null {
	return analytics ? `https://www.googletagmanager.com/gtag/js?id=${id}` : null
}

/** Starts analytics, or stops it and removes what it and click recording left in the browser. Null decides nothing. */
export function applyChoice(analytics: Analytics, id: string) {
	if (analytics === null) return
	if (analytics) return startAnalytics(id)
	;(window as unknown as AnalyticsWindow)[`ga-disable-${id}`] = true
	for (const cookie of expireAnalyticsCookies(document.cookie, location.hostname)) document.cookie = cookie
	try {
		sessionStorage.removeItem(CLICK_SESSION_KEY)
	} catch {
		// Storage is blocked, so the SDK could not keep an ID there either.
	}
}

/** Call it with every choice: it sends `event` the first time analytics is approved, and never again. */
export function sendOnceApproved(event: EventName, id: string | undefined) {
	let sent = false
	return (analytics: Analytics) => {
		if (!analytics || !id || sent) return
		sent = true
		startAnalytics(id)
		trackEvent(event)
	}
}

/** Loads Google Analytics only once the visitor has approved it, and stops it when they change their mind. */
export function GoogleAnalytics() {
	const { analytics } = useConsent()

	useEffect(() => applyChoice(analytics, GA_ID!), [analytics])

	const src = analyticsScript(analytics, GA_ID)
	return src && <Script src={src} strategy="afterInteractive" />
}

/** Sends `event` once per visit to the page it is on, when the visitor has approved analytics or as soon as they do. */
export function TrackView({ event }: { event: EventName }) {
	const { analytics } = useConsent()
	const [send] = useState(() => sendOnceApproved(event, GA_ID))

	useEffect(() => send(analytics), [send, analytics])

	return null
}
