/** `live` sends to Lucy. `demo` checks the entries and shows the result, but sends nothing. */
export type ContactFormMode = 'live' | 'demo'

const CONTACT_FORM_MODE_ENV = 'CONTACT_FORM_MODE'

/**
 * Whether the contact form sends. Decided on the server: `live` in Vercel
 * production, `demo` everywhere else, unless CONTACT_FORM_MODE=live turns
 * sending on for one deliberate test. `live` is the only accepted value, so no
 * setting can quietly stop production from sending; anything else throws. A
 * production build with no VERCEL_ENV may be the live site with that Vercel
 * setting off, so it is logged as an error; not sending stays the safe default.
 */
export function contactFormMode(env: Record<string, string | undefined> = process.env): ContactFormMode {
	const override = env[CONTACT_FORM_MODE_ENV]?.trim()
	if (override && override !== 'live') {
		throw new Error(`${CONTACT_FORM_MODE_ENV} must be "live" or unset; got "${override}".`)
	}
	if (override === 'live') return 'live'
	if (!env.VERCEL_ENV && env.NODE_ENV === 'production') {
		console.error(
			`[contact-form] VERCEL_ENV is not set, so the contact form is NOT sending. If this is the live site, turn on "Automatically expose System Environment Variables" in Vercel, or set ${CONTACT_FORM_MODE_ENV}=live, then redeploy.`,
		)
	}
	return env.VERCEL_ENV === 'production' ? 'live' : 'demo'
}
