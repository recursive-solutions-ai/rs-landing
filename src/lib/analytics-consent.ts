/**
 * What a visitor's cookie choice means. Pure: the browser parts are in
 * `components/analytics/consent-store.ts`.
 */
export type ConsentChoice = 'all' | 'essential'

/** The localStorage key holding the choice. The cookie policy names it. */
export const CONSENT_KEY = 'cookie-consent'

/** The sessionStorage key where the Growth Engine SDK keeps its random ID for recorded clicks. The SDK does not export it. */
export const CLICK_SESSION_KEY = 'rs_contact_session'

export interface ConsentState {
	/** Whether analytics may run and email-link clicks may be recorded. Null while there is nothing to decide: no analytics ID, or the choice is not read yet. */
	analytics: boolean | null
	barOpen: boolean
}

/**
 * `stored` is undefined until the browser has read it (the server never can), and null when
 * nothing is saved. Only a saved "all" allows analytics; anything unknown asks again.
 */
export function consentState({
	measurementId,
	stored,
	reopened,
}: {
	measurementId: string | undefined
	stored: string | null | undefined
	reopened: boolean
}): ConsentState {
	if (!measurementId || stored === undefined) return { analytics: null, barOpen: false }
	const chosen = stored === ('all' satisfies ConsentChoice) || stored === ('essential' satisfies ConsentChoice)
	return { analytics: stored === ('all' satisfies ConsentChoice), barOpen: !chosen || reopened }
}

/**
 * The `document.cookie` writes that delete every Google Analytics cookie in `cookies`.
 * Google sets them on the widest domain it can, and a delete only works on the exact
 * domain, so each parent domain is tried; the browser ignores the ones that do not apply.
 */
export function expireAnalyticsCookies(cookies: string, hostname: string): string[] {
	const names = cookies
		.split(';')
		.map((cookie) => cookie.split('=')[0].trim())
		.filter((name) => name === '_ga' || name.startsWith('_ga_'))
	const labels = hostname.split('.')
	const domains = ['', ...labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`)]
	return names.flatMap((name) => domains.map((domain) => `${name}=; path=/; max-age=0${domain}`))
}
