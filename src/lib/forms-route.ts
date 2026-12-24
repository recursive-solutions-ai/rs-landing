import { CONTACT_FORM_SLUG } from './contact-form'
import { contactFormMode } from './contact-form-mode'
import { publicSettings } from './form-settings'

type Handler = (request: Request) => Promise<Response>

function withoutPrivateSettings(row: unknown): unknown {
	if (typeof row !== 'object' || row === null || !('settings' in row)) return row
	const settings = publicSettings(row.settings)
	return { ...row, settings: settings && JSON.stringify(settings) }
}

/**
 * Wraps the Growth Engine handler for its `/forms` routes. The SDK's
 * `submitForm` runs in the browser and reads the whole form row first, alert
 * recipients and reply email included, so those are removed from every answer.
 * A contact-form submit is refused outside `live` mode, whatever the page did.
 */
export function guardForms(handle: Handler): Handler {
	return async (request) => {
		const { pathname, searchParams } = new URL(request.url)
		// Same test the SDK uses to route a request to its forms code.
		if (!pathname.includes('/api/rs/forms')) return handle(request)

		if (
			searchParams.get('action') === 'submit' &&
			searchParams.get('slug') === CONTACT_FORM_SLUG &&
			contactFormMode() !== 'live'
		) {
			console.warn('[contact-form] Refused a submission: this deployment does not send.')
			return Response.json({ ok: false, error: 'This site is not sending forms.' }, { status: 403 })
		}

		const response = await handle(request)
		const body: unknown = await response.json()
		return Response.json(Array.isArray(body) ? body.map(withoutPrivateSettings) : withoutPrivateSettings(body), {
			status: response.status,
			headers: response.headers,
		})
	}
}
