/** The only form settings that may leave the server. */
export interface FormSettings {
	submitButtonText?: string
	successMessage?: string
}

/**
 * Pick the public settings out of a form row's `settings` JSON. The rest (alert
 * recipients, the reply email's HTML) is dropped by default, so a setting Lucy
 * adds later stays private too. Null when there are no readable settings.
 */
export function publicSettings(raw: unknown): FormSettings | null {
	if (typeof raw !== 'string') return null
	let settings: unknown
	try {
		settings = JSON.parse(raw)
	} catch {
		return null
	}
	if (typeof settings !== 'object' || settings === null) return null
	const { submitButtonText, successMessage } = settings as Record<string, unknown>
	return {
		...(typeof submitButtonText === 'string' ? { submitButtonText } : {}),
		...(typeof successMessage === 'string' ? { successMessage } : {}),
	}
}
