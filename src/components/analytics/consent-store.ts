'use client'

import { useSyncExternalStore } from 'react'
import { CONSENT_KEY, consentState, type ConsentChoice, type ConsentState } from '@/lib/analytics-consent'

/** Without an ID there are no analytics cookies, so there is no bar and no Cookie settings control either. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

let reopened = false
/** The choice for this page view, when the browser refuses to store it. */
let unsaved: ConsentChoice | null = null
const listeners = new Set<() => void>()
const changed = () => listeners.forEach((listener) => listener())

export function subscribe(listener: () => void) {
	listeners.add(listener)
	// A choice made in another tab applies here too, over one this tab could not save. No key: everything was cleared.
	const fromAnotherTab = ({ key }: StorageEvent) => {
		if (key === CONSENT_KEY || key === null) unsaved = null
		listener()
	}
	window.addEventListener('storage', fromAnotherTab)
	return () => {
		listeners.delete(listener)
		window.removeEventListener('storage', fromAnotherTab)
	}
}

/** With storage blocked an opt-out could not be remembered, so it reads as one and analytics stays off. */
export function readChoice(): string | null {
	if (unsaved) return unsaved
	try {
		return localStorage.getItem(CONSENT_KEY)
	} catch {
		return 'essential' satisfies ConsentChoice
	}
}

export function chooseConsent(choice: ConsentChoice) {
	try {
		localStorage.setItem(CONSENT_KEY, choice)
		unsaved = null
	} catch (error) {
		console.warn('[consent] The browser did not store the cookie choice; it holds for this page view only.', error)
		unsaved = choice
		// The older choice must not come back on the next page: a full store still allows a removal, and the visitor sees the notice again.
		try {
			localStorage.removeItem(CONSENT_KEY)
		} catch {
			// Storage is blocked altogether, so nothing older can be read either.
		}
	}
	reopened = false
	changed()
}

export function reopenConsent() {
	reopened = true
	changed()
}

/** Global Privacy Control, a browser setting that says "do not track or share". */
const readPrivacySignal = () => (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true

/** The server and the first browser render know no choice, so pages stay static and the bar never flashes. */
export function useConsent(): ConsentState & { reopened: boolean } {
	const stored = useSyncExternalStore<string | null | undefined>(subscribe, readChoice, () => undefined)
	const isReopened = useSyncExternalStore(subscribe, () => reopened, () => false)
	const privacySignal = useSyncExternalStore(subscribe, readPrivacySignal, () => false)

	return { ...consentState({ measurementId: GA_ID, stored, privacySignal, reopened: isReopened }), reopened: isReopened }
}
