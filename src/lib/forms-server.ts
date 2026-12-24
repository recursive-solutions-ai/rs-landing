import "server-only"
import { getClientDb } from "@growth-engine/sdk-server"
import { CONTACT_FORM_SLUG, toContactForm, type PublicContactForm } from "./contact-form"
import { getEnvStatus } from "./env"
import { publicSettings, type FormSettings } from "./form-settings"

export type FormFieldType =
	| "text"
	| "email"
	| "tel"
	| "textarea"
	| "select"
	| "checkbox"
	| "number"
	| "url"

export interface FormField {
	name: string
	label: string
	type: FormFieldType
	required: boolean
	placeholder?: string
	options?: string[]
	order: number
}

/** A form as pages receive it. Alert recipients and the reply email are already removed (`publicSettings`). */
export interface FormDefinition {
	id: string
	slug: string
	name: string
	description: string | null
	fields: FormField[]
	settings: FormSettings | null
	status: "active" | "archived"
}

function parseJson<T>(value: unknown): T | null {
	if (typeof value !== "string") return null
	try {
		return JSON.parse(value) as T
	} catch {
		return null
	}
}

function toDefinition(row: Record<string, unknown>): FormDefinition {
	const fields = parseJson<FormField[]>(row.fields) ?? []
	fields.sort((a, b) => a.order - b.order)
	return {
		id: row.id as string,
		slug: row.slug as string,
		name: row.name as string,
		description: (row.description as string | null) ?? null,
		fields,
		settings: publicSettings(row.settings),
		status: row.status === "archived" ? "archived" : "active",
	}
}

export async function getForm(slug: string): Promise<FormDefinition | null> {
	const tursoUrl = process.env.TURSO_DATABASE_URL
	const tursoAuthToken = process.env.TURSO_AUTH_TOKEN
	if (!tursoUrl || !tursoAuthToken) return null

	try {
		const db = getClientDb(tursoUrl, tursoAuthToken)
		const result = await db.$client.execute({
			sql: "SELECT id, slug, name, description, fields, settings, status FROM forms WHERE slug = ? LIMIT 1",
			args: [slug],
		})
		const row = result.rows[0]
		if (!row) {
			console.warn("[getForm] No form with this slug", slug)
			return null
		}
		return toDefinition(row)
	} catch (err) {
		console.warn("[getForm] Failed to load form", slug, err)
		return null
	}
}

/**
 * The contact form, or null when it could not be loaded or could not send. The
 * reason is always logged, because the page only tells visitors to email us.
 */
export async function getContactForm(): Promise<PublicContactForm | null> {
	const { missing } = getEnvStatus()
	if (missing.length > 0) return unavailable(`missing environment variables: ${missing.join(", ")}`)
	const definition = await getForm(CONTACT_FORM_SLUG)
	if (!definition) return unavailable("the definition could not be loaded (see the [getForm] line above)")
	if (definition.status !== "active") return unavailable("the form is archived in Lucy")
	if (definition.fields.length === 0) return unavailable("the definition has no readable fields")
	const { settings } = definition
	if (!settings) usingOwnWording("the settings could not be read")
	else {
		if (!settings.submitButtonText?.trim()) usingOwnWording("the button text is blank")
		if (!settings.successMessage?.trim()) usingOwnWording("the success message is blank")
	}
	return toContactForm(definition)
}

function usingOwnWording(reason: string) {
	console.warn(`[contact-form] Showing this site's own wording instead of Lucy's: ${reason}.`)
}

function unavailable(reason: string): null {
	console.error(`[contact-form] Unavailable: ${reason}.`)
	return null
}

/** The fixture form, through the same steps as a real row. Development server only: a build drops this code. */
export async function getContactFormFixture(): Promise<PublicContactForm | null> {
	// Written as a branch, not an early return, so the bundler leaves the import out of a build.
	if (process.env.NODE_ENV !== "production") {
		const { CONTACT_FORM_ROW } = await import("./contact-form.fixture")
		return toContactForm(toDefinition(CONTACT_FORM_ROW))
	}
	return null
}
